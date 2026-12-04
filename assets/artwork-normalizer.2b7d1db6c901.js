(function(){
  'use strict';
  // Detect only large enclosed, rectangular card surfaces. Full-canvas artwork
  // touches the image boundary and is deliberately left unchanged.
  function regions(pixels,width,height){
    const found=[];
    for(const light of [true,false]){
      const mask=new Uint8Array(width*height),seen=new Uint8Array(width*height);
      for(let i=0;i<mask.length;i++){const k=i*4,v=(pixels[k]+pixels[k+1]+pixels[k+2])/3;mask[i]=pixels[k+3]>220&&(light?v>218:v<95)?1:0;}
      for(let start=0;start<mask.length;start++){
        if(!mask[start]||seen[start])continue;
        const queue=[start];seen[start]=1;let head=0,x0=width,y0=height,x1=0,y1=0;
        while(head<queue.length){const i=queue[head++],x=i%width,y=Math.floor(i/width);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
          for(const next of [x?i-1:-1,x<width-1?i+1:-1,y?i-width:-1,y<height-1?i+width:-1])if(next>=0&&mask[next]&&!seen[next]){seen[next]=1;queue.push(next);}
        }
        const w=x1-x0+1,h=y1-y0+1,area=w*h,ratio=w/h;
        if(x0<width*.025||y0<height*.025||x1>width*.975||y1>height*.975)continue;
        if(area<width*height*.075||ratio<1.15||ratio>2.5||queue.length/area<.61)continue;
        found.push({x:x0,y:y0,w,h,area,light});
      }
    }
    found.sort((a,b)=>b.area-a.area);
    if(!found.length)return [];
    const a=found[0],b=found.find(b=>b!==a&&b.light===a.light&&Math.abs(b.y-a.y)<height*.06&&Math.abs(b.h-a.h)<height*.08&&Math.abs(b.area-a.area)<a.area*.6&&(b.x>=a.x+a.w||a.x>=b.x+b.w));
    if(b)return [a,b].sort((a,b)=>a.x-b.x);
    if(Math.abs(a.x+a.w/2-width/2)>width*.14||Math.abs(a.y+a.h/2-height/2)>height*.14)return [];
    return [a];
  }
  async function normalize(source){
    if(typeof document==='undefined'||!source?.startsWith('data:image/'))return source;
    const im=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=source;});
    const sample=document.createElement('canvas');sample.width=384;sample.height=Math.round(384*im.naturalHeight/im.naturalWidth);const sc=sample.getContext('2d');sc.drawImage(im,0,0,sample.width,sample.height);
    const boxes=regions(sc.getImageData(0,0,sample.width,sample.height).data,sample.width,sample.height);if(!boxes.length)return source;
    const out=document.createElement('canvas');out.width=1050;out.height=600;const ctx=out.getContext('2d');
    const sw=im.naturalWidth/sample.width,sh=im.naturalHeight/sample.height;
    const fill=boxes[0],color=sc.getImageData(Math.round(fill.x+fill.w*.5),Math.round(fill.y+fill.h*.06),1,1).data;ctx.fillStyle=`rgb(${color[0]},${color[1]},${color[2]})`;ctx.fillRect(0,0,1050,600);
    for(let n=0;n<boxes.length;n++){
      const box=boxes[n],inset=Math.min(box.w,box.h)*.012,b={x:box.x+inset,y:box.y+inset,w:box.w-inset*2,h:box.h-inset*2},cell=1050/boxes.length,scale=Math.min(cell/(b.w*sw),600/(b.h*sh)),w=b.w*sw*scale,h=b.h*sh*scale;
      // Fill each cell from the card's own edge pixels, then contain the face.
      // This extends the background without stretching logos or cutting text.
      const dx=n*cell+(cell-w)/2,dy=(600-h)/2;
      ctx.drawImage(im,(b.x+b.w*.5)*sw,(b.y+b.h*.06)*sh,sw,sh,n*cell,0,cell,600);
      ctx.save();ctx.beginPath();ctx.roundRect(dx,dy,w,h,Math.min(w,h)*.14);ctx.clip();
      ctx.drawImage(im,b.x*sw,b.y*sh,b.w*sw,b.h*sh,dx,dy,w,h);ctx.restore();
    }
    return out.toDataURL('image/png');
  }
  const api={regions,normalize};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.NAMI_ARTWORK_NORMALIZER=api;
})();
