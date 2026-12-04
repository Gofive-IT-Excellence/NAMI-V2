(function(){
  'use strict';
  const W=1050,H=630;
  const originals=typeof module!=="undefined"&&module.exports?require("./template-backgrounds.js"):window.NAMI_TEMPLATE_BACKGROUNDS;
  const additions=typeof module!=="undefined"&&module.exports?require('./additional-templates.js'):window.NAMI_ADDITIONAL_TEMPLATES;
  const definitions=[
    {id:'sky',name:'Sky Lines / Neon Edge',category:'Modern',light:true,front:'sky',back:'neon'},
    {id:'glass',name:'Crystal / Orbit Waves',category:'Minimal',light:true,front:'glass',back:'orbit'},
    {id:'electric',name:'Blue Geometry / Electric Flow',category:'Tech',light:true,front:'geometry',back:'electric'},
    {id:'metal',name:'Midnight Metal',category:'Luxury',light:false,front:'metal-front',back:'metal-back'},
    {id:'violet',name:'Violet Corporate',category:'Corporate',light:false,front:'violet',back:'violet-wave'},
    {id:'ocean',name:'Ocean Wave',category:'Creative',light:false,front:'ocean-front',back:'ocean-back'}
  ];
  // Keep the supplied assets intact; each template pairs a brand side with an information side.
  const pairs=[
    ['neon-orbit','reference-pastel',true,false,'#839fe0',false],
    ['cyan-edge','blue-ribbon',true,false,'#51b8e6',false],
    ['lime-wave','reference-lime',true,false,'#40b95c',false],
    ['tech-portal','navy-panels',false,false,'#f4af2e',true],
    ['fresh-geometry','teal-gradient',true,true,'#58ad2a',true],
    ['vibrant-ribbon','magenta-glass',true,false,'#8b24cb',true],
    ['color-pop','reference-color',true,true,'#078af1',true],
    ['aurora-wave','pastel-flow',true,false,'#67a9dd',false],
    ['navy-gold','gold-corporate',true,false,'#d5a126',true]
  ];
  for(const [id,front,light,backLight,accent,accentLine] of pairs){
    const source=additions.find(d=>d.id===id);
    definitions.push({...source,front,back:id,light,backLight,accent,accentLine,height:630,layout:'reference'});
  }
  for(const def of additions)originals[def.id]=def.backgroundUrl;
  // Artboard numbers come directly from the user's paired reference sheet.
  const referencePairs=[[1,2],[3,4],[5,6],[7,8],[9,10],[11,12],[22,23],[24,25],[26,27],[28,29],[30,31],[32,33],[34,35],[36,37],[38,39]];
  definitions.forEach((def,i)=>{def.referenceCards=referencePairs[i];def.pairNumber=i+1;});
  const svgBackground=content=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="630" viewBox="0 0 1050 630">'+content+'</svg>');
  const cleanReferenceBackgrounds={
    'reference-lime':svgBackground('<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#faffff"/><stop offset="1" stop-color="#e0f5f5"/></linearGradient><linearGradient id="l"><stop stop-color="#b8f879"/><stop offset="1" stop-color="#e0ff40"/></linearGradient></defs><path fill="url(#g)" d="M0 0H1050V630H0Z"/><path fill="url(#l)" d="M0 0H280L0 180ZM720 630L1050 430V630Z"/><path fill="#a9f16a" opacity=".7" d="M0 0H180L0 115ZM860 630L1050 510V630Z"/><path fill="#fff" opacity=".5" d="M0 45L200 0H250L0 140ZM810 630L1050 455V490L880 630Z"/>'),
    'reference-color':svgBackground('<path fill="#fff" d="M0 0H1050V630H0Z"/><path fill="#ff456f" d="M800 0H970Q940 100 800 120Q785 65 800 0Z"/><path fill="#078af1" d="M910 0H1050V165Z"/><path fill="#ffcf00" d="M900 630L1050 440V630Z"/>'+Array.from({length:12},(_,i)=>'<circle cx="'+(725+(i%4)*25)+'" cy="'+(500+Math.floor(i/4)*25)+'" r="4" fill="#078af1"/>').join('')),
    'reference-pastel':svgBackground('<defs><linearGradient id="p" x2="1" y2="1"><stop stop-color="#f9edf9"/><stop offset=".55" stop-color="#e8f5ff"/><stop offset="1" stop-color="#c4b1f6"/></linearGradient><linearGradient id="b"><stop stop-color="#bd9af9"/><stop offset=".55" stop-color="#7ce9f4"/><stop offset="1" stop-color="#aba2f6"/></linearGradient></defs><path fill="url(#p)" d="M0 0H1050V630H0Z"/><path fill="#b7e6fa" opacity=".65" d="M500 0H805Q690 210 500 0Z"/><path fill="url(#b)" d="M0 630Q220 530 430 600T1050 525V630Z"/><path fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" d="M0 628Q220 530 430 600T1050 525"/>')
  };
  Object.assign(originals,cleanReferenceBackgrounds);

  const defaultQr='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQAAAABTUiuoAAACDUlEQVR4nO1bQWrDQAwcyYYebegD/BTnZ6U/s5+SBxS8x0CMirTrmKZQtpdExJqDE2/mIDSWVlo5JKjEzLVMIKgczkI8LtXgoCKcVQ0OKhRU0IKoB+iUiPLFcApnuXpcRlEsgMi5BdCJyITGVsWZrTXg16amWwh1FwKSSpaDrnVnawX4GFTSTIjZ0uFTDPgDjKNT218r6U2A1JMgPcIADir+7azONirdwZaV7NZiS0Su4VdvT9ZstZ8mQaAROuV9a80loTNbcfRMKPvCPGiV0V1IfizDga0cVCgs61mDZbFlxXvptfZ6g8NZcFJlpPcr5uHalnBKfQ4sAtZtjZ9tKx+eitL/3trhUmoAMnXWGJcWWaZwFjtRa1wawWj1n2qUjzb01nQLtVypJTdlTDK7tSgroRax5UktmEZTZxpplGXdth8itvxV8DSe9Rij+9IKXuuN1Gsj1sSprr9MKCqUxpFtVIvVFrFvuVQL9s2SoBaBOQkWRE3oTa0d26Rrk6xUh1HBu1DrfnaM2S52YrgNuR5gQBUYR6fiLqJKTbit7RSJ7hjuZsf0YROT7Vw+b2OPMKACXEM6FFU+B5GcDu1WljXeonGrFjTKyjmhhtU8lFMNeLT1aNS2fHaa73S0P0o+edf5luXEeIvG7+yYqDeNSudlzXLMt7yoRfGvBTxZAg4qwlnV4KAinFWNF3XWN6pkT53wkfmpAAAAAElFTkSuQmCC';
  const defaults={qrHref:defaultQr,name:'Your Name',title:'Your Position',company:'',tagline:'AI BUSINESS CARD DESIGNER',phone:'+66 81 234 5678',email:'hello@company.com',website:'www.company.com',address:'Bangkok, Thailand'};
  // Exact supplied PNG bytes, also embedded in exported SVG/PNG cards.
  const defaultLogo=originals['card-13'];
  const whiteLogo='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhQAAAGACAYAAAD1ZfstAAAACXBIWXMAAC4jAAAuIwF4pT92AAAGI2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgMTAuMC1jMDAwIDc5LmQyMGU0NjYzMCwgMjAyNS8xMi8wOS0wMjoxMToyMyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI3LjggKDIwMjYwNTE2Lm0uMzU0MyBjMmZjNTU2KSAgKE1hY2ludG9zaCkiIHhtcDpDcmVhdGVEYXRlPSIyMDI2LTEyLTAzVDExOjE1OjQ3KzA3OjAwIiB4bXA6TW9kaWZ5RGF0ZT0iMjAyNi0xMi0wNFQxNjozOTowNyswNzowMCIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAyNi0xMi0wNFQxNjozOTowNyswNzowMCIgZGM6Zm9ybWF0PSJpbWFnZS9wbmciIHBob3Rvc2hvcDpDb2xvck1vZGU9IjMiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6ODE3YTE5MjEtYmQ5Mi00OGFhLWJmMzgtMDNlOGQ3ZDlmNWNmIiB4bXBNTTpEb2N1bWVudElEPSJhZG9iZTpkb2NpZDpwaG90b3Nob3A6ZDI0NzU2MWQtMTQ0Yi05ZTQyLWJiNzAtYjcxZjdmNWUxNWI5IiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6NTc1ZmFhNGUtMjFiOS00MDQ1LTgyNjYtZGJhMGI2OWE2NzQxIj4gPHhtcE1NOkhpc3Rvcnk+IDxyZGY6U2VxPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iY3JlYXRlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDo1NzVmYWE0ZS0yMWI5LTQwNDUtODI2Ni1kYmEwYjY5YTY3NDEiIHN0RXZ0OndoZW49IjIwMjYtMTItMDNUMTE6MTU6NDcrMDc6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCAyNy44ICgyMDI2MDUxNi5tLjM1NDMgYzJmYzU1NikgIChNYWNpbnRvc2gpIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDo4MTdhMTkyMS1iZDkyLTQ4YWEtYmYzOC0wM2U4ZDdkOWY1Y2YiIHN0RXZ0OndoZW49IjIwMjYtMTItMDRUMTY6Mzk6MDcrMDc6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCAyNy44ICgyMDI2MDUxNi5tLjM1NDMgYzJmYzU1NikgIChNYWNpbnRvc2gpIiBzdEV2dDpjaGFuZ2VkPSIvIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuVgY5YAABTVSURBVHja7d3rVRtJAobhz3vmP2wE4AjQRoAmAjQRWI7ATASDIxhtBBYRDI7AIoIREYyIYE0E7I9u1ozX2Fx0qap+nnM43usYWurmVXVV9avb29sAALzEPxwCAEBQAACCAgAQFAAAggIAEBQAgKAAAAQFAICgAAAEBQAgKAAAQQEAICgAAEEBAAgKAEBQAAAICgBAUAAAggIAEBQAAIICABAUAICgAAAEBQCAoAAABAUAICgAAEEBACAoAABBAQAICgBAUAAACAoAQFAAAIICABAUAACCAgAQFACAoAAABAUAgKAAAAQFACAoAABBAQAgKAAAQQEACAoAQFAAQBv2k8z7PxEUAPAsp0ne9FGBoACAPHeEIkYoBAUAvMTIIRAUAICgAICUcsvj2KFYn1e3t7eOAgBDcv8X3yuHI0YoAOCJDr/692OHRFAAQF44IfPQIREUAPDSoLDiQ1AAwJON45ZHTMoEgLxodcd/vvGfv06ycnhihAIA8vTRiRilEBQA8FSTB/7zqUMTtzwAIM+/3RG3PWKEAgAeafrC/54YoQCAVZKD7/z3N/H00RihAIB8d/Th4Af/mz2jFDFCAQB5/ujEnevYOTNGKAAgzxqduHOQ5MwhixEKAMjfV3as0t3OeKybdKMUnx2+GKEAgHSjDXtP/P/sJZk7dDFCAQDpdr/89IL//y9JLhxGQQFA3Op4wT/jJt2TSFcOZ9zyAGCQLl4YE+n//xf2phAUAAzTPMnxmv5ZR0lmDqmgAGBYTpO8WfM/841JmjGHAoAMab+JDxv855/bSTNGKABI68tDP2z47zBS8QM/OQQApO45E2+29He9uXdrxcZXccsDgDSxNPQi65uA+RRXSSaxpDRueQCQyjetWu0oJpJu9ceyjwoEBQCpb1Rilm4HzL0dfy97Sf6IvSoEBQCpbRXHKsm7wr6vk/77OhUUAFB+SHwoYFQi3xmt+L3/PqcxKRMAUsqtjUm65aAHFX7/1+luzcwzoNUgggKAUkz6rzcN/Uwf082zuGg9LgQFALtw2H+N+6/jAfzMl0kW6VaILNPYslNBAUA2eOvibrLi6N5qiGOH5m+RcWfR/zlLhaMZggKANLCLZRq7TTKx9TYA5H9bVO/n7/s0GJ3IN3fe/PzVs0lihAIA8qjdLkf91zh1rubIM1Z/LPJlDsWypYmaggKAFDJJc5JuH4ejxkYf5ulWeaxilQcAbDUuTvu42Kvw+7/pI2I2pAeICQoAUvAqkWm6OQV7lYTELJWu0hAUAAxl+elpwWHxfqghISgASIW3QmbpHsiVgvaRmGZAtzbi4WAAVG6VbuLm23S3F3bt13QrVFZeGiMUANRplG7i49GOln9O0i37RFAAkPrnVsyz3VsgV+lGJT47/HHLA4AmfE43UnC+pb/vPN3IiJgQFAA0aLqFqDjv/x4EBQCiQkzEHAoA+KGLrHdOxVW62xwICgAyrImai6xn9ce1OROCAoAMegOsZV6+q+a/LA2NORQAZMgbYE3z8k2rxESMUADAc+dTXKbbawJBAQDZTzda8dRbH69tpx23PAAgXza+OsvTnxoqJmKEAgDyjTkVB4/4392km9BpVUeMUADA184e+b+biYkYoQCAPH+UwuhEjFAAwI/MH/Hfi4kYoQCA/GDFx39iZcfG/OQQDN446xtOdDKmud0GDx2GtLjyYTnQn/tjvr0vxZXrl6Dg4RIf9V/796JhlJdvRZsn7IG/uve1vPcnZZr0X6Os5zkI1GFI5+pDG13NvQ3ilgf/+yR594tgnMctj9qlq3QP71n2f/pkkJ0/9vmsgvcN23fZn6N3X63e9nC7Q1AM/tPkuP+z9l8Ed4Fx0chFqxaj/pOZ0Qge62N/nl6k3gmMy6/e89du7QmKof4CmPZfe43+jDf9xWrm9kg2PSrxwWFgDXExr+z7niV5d+/fn6/hQWLEstGaLv7LJH/2J8Jewz/rXpI3/c+6SnKabpgSMUFZTvr30d321rV8yl/k/0csiBGKND6x8rT/2nM4ct5ftFYORV56q+wPh4EBn6eHSf669+9/dqtVUAiJ4V6w3A55/oV06X2FsMj9X3yvvFxxyyPt3tr4zUX/QXe3Q+YmUuU59469r9jWefpX/57bL3QiOIIirU62XKS7H2npXhsXrBS4gdmJw8CWvUs3SjFNeZtcJd2yWARFWnoK3p9Jjh2Kpi5YKXD0C7KjidYf+g9Nhw6HoCAbGZW4u72BC1a2MBkTdum4v+ZNC9mLAkHRhNN0oxI2FGr3gpXCbneYO0FJ8T/Pbm9VeqqooEgLKzjmSX53KJq/YLX4ADjIGudALdKN1GZHE5Q/9h/uiGWjNcbEIkYlsuWZ3NMY3pz3F3BIgTvjTuwDESMU5CnzJVZiYuuO+gvVxP4TkFJHFD+5TSkoeNqSUPewd3fB+iOGNqFkH0SFoEBM1OL31PcQIxhaVDhHBQViIrVMBBviBWvhpaeic3TmMAgKxISoKNPKy07q2qxu6jAICsSEqIgRCog5FbFslFgamiE9EXEoF62l9yUV8mjxGKEYKjERIxUp90mjUJuLWPYsKDLMR0OLCVFR8oX52stN6lv2fRG73gqKDOvBS+8cBlFRsM+xFwepdoM6I2wxhyID2YVwaRJmzKlINSMVJ15qKvRL//5FUKTleRPHDoOoiInDkA0/9+MwnhQatzzS7GPIxUTc/khdtz7G6R6cBqlsPsXcYYgRikY/6a3c6oiRinrfvzNPISVufRAjFClgVYeYiJGK1DtSMe0vzlZ/UNu116oPQdGMsU92oiJtrfN/G7dBqMNBrFiKWx4xEbMQVxuc2HTYn/Bx+yO1rloa9V/7/Z+06bjyCZqjeE6NoEj9oxOfKvp+r/sAWqRb3rrM9p5pMuqP17iByDj3bAHS5lya8b2vI+ckgiKeifCNk21e0D74o/7kn1QcFy5gZAAjVNP+q4bz9HWMUgiKGJ3IhoYBZ/3X58J3Fq11ya2oYCimSc4KDwvno6CIuRObObFOK9v0ZdxfsI5FBRTrrL+27NnsiljlkXUN2R8XOkfi5/4X3OcKA22c+pYuvrHBDgMLilGSy5S52ZW4FxSpcVfM0nzsT/RF6l+6OOo/+YsKKM+qj//3rs3ELY+sYyOgPcPu2cb8inlFm4a5/UEGOLeitI39fm7gg1WMUAznBCrp5Hnb8C+xi/6T0LWRCijSvD9Hbwq7RiMoqvnUXIpfB/ALbJnuFsiVqIBiz9GSomLiJREUqWTjl5OUM7w+y3BuMY1FBRQdFacFTc4UFYIiNSxtTCHbZU8zvHkrogJS9O2P90YpEBT1vElvBnyyiApI8ctKL334Q1DU8SY9y7C3lxUVkOInrqeAp5B6mJ2gSMn72u9629nLDGfehKiAVLtPxXsfAAUF5Y9OICqgdLPsftWHEQpBkZK3286ORycWXgZRAZWcmzMfAmOnTFLiw8Ds/pbvLuddpI5HySd21GQ45+Uqu90I8JWXIUYoCnS844d+iQkjFVDbeXlhlEJQkP+bkJkdb0GNqIBUOJdiyNduQUFxb0q/eEQFpNIdNG8EhaCgjDflTX9SIioglT7kL1Z6CAp2HxQLh19UQOoepcgOJ4YiKCjgZBQVogJcwxAUaWPYzMkoKiCVL7nPAFfnCQpS2rDZZ4dfVAAICmKEQlSICgbu0iEQFJTxyxBRASAoQFSICkBQgKgQFQCCAkQFgKAAUSEqAEEBokJUAIICRIWoABAUICoABAWIClEBCAoQFaICEBQgKkQFgKAAUQEgKEBUiApAUICoEBXA0PzkEMCDUbFIclRJVCTJ1Eu3UZP+67DS73/Rx+fKS4mgAFEhKrZv1P8iPqr85zhO8luS8ySn/Xsc4pYHuP3h9sd2YmLRQEx8/T5ZJNn38iIoQFSIis3bT3KRZK/Bn+3I+wRBAaJCVGzHaZKDhn++k3QjMCAoQFSIig2a+hlBUICoEBUvdZBhzBEBQQGiQlQAggJEhagABAWIClHRtJsB/IwrLzOCAkSFqNisCz8jCAoQFaLipc7S9ijFlaBAUICoEBXZyu2A07R7O2fqJUZQgKgQFdsxT/K2sZGKq/69uvTyIihAVIiK7UbFYZL3Fb2233LZx9FITLAJr25vbx2FPPio3+NdvS4Of2p/BsQi9TxQ6jyGv3ENJUYoIEYqYqQCEBQgKkQFICgAUQEICkBUiApAUICoEBWAoABRISoAQQGICkBQOAQgKkQFIChAVIgKQFCAqBAVgKAARAWAoABRISoAQQGiQlQAggIQFYCgAEQFgKAAUSEqAEEBokJUAIICEBVAG35yCKD4qFgkOaokKpJkOqDXaFzRe2nplEJQgKgQFWVFxGmSk8q+75skF0nOkqycWsQtD3D7w+2PnZkl+VRhTCTJXv/aLJNMnFYIChAVomJ3MfGugZ9jL8kfFd2uQVAAoqKZqBg3EhP3zZ1SCAoQFaJiu04bfC8dZFgTaBEUgKjYuZNG30vmUiAoQFSIii0ZNfw+2ncqISgAUeGXLggKQFRUYuFtBoICRIWoWIerRt87ds9EUACiIpZYZg17a4CgAETFFn/xtjZK8e/YghtBAYiK7GKJ5XUj75PztLm3BoICEBXFW6VbQnpe8XvjJsn72NCKDXh1e3vrKOTBmd3Hu3pdHH6ynuWOi9TxlNK7T821/KI7TDdiUdOS0lW6p41+dg0lHl8OxKPPS/nlbEIjxC0PcPvD7Q9AUACiAhAUgKgQFSAoAFEhKgBBAaJCVACCAhAVgKAARIWoAEEBiApRAQgKQFQAggIQFaICBAUgKkQFCApAVIgKQFAAogIQFICoEBUgKABRISpAUACiQlQAggIQFYCgAESFqABBAYgKUQGCAhAVogIQFICoAAQFICpEBQgKQFSIChAUAKICEBSAqBAVICgAUSEqQFAAokJUgKAAEBWAoABEhagAQQGIClEBggIQFaICBAWAqAAEBSAqRAUICkBUiAoQFICoEBUgKABEBSAoAFEhKkBQAKJCVICgABAVICgARIWoAEEBiApRAYJikEYOAaJCVFTu0CEQFOzevkOAqBAVlTtwCAQFnaWyB1EhKqq7ht04/IKixItb3PIAUSEqqgqKpcMvKBAUICraMHYIBAVfLHb4dx87/IgKUSEoYoRCULAGE4cAUSEqUuek8uOB3q4WFKS0EQpBAaLCh6EYoRAU7bje8YXJ8lEQFbWZ7vjvXzllBEWJVgM/MUFUiIo8cXXHsREKQUGKu+1x6iUAUVGRsx3//ZdOE0EhKPLgTnOiAkRFKlnu/sbohKCg3DfnWcylAFFRvpkPgYKC71+4dn3R2jNrHERF4U5Txv45gkJQFO2igO/hJJaRgqhIsRMxzwr4Pq7sQSEoBMXjzGNLbhAVKW4Tq4t0I6klXCMRFCl9HsV1Ad/H3a0P8ymg/qhYNHIuz5IcxSR6BEVqG6U4auhCBEOOiuP+XD6s+JjPC1jVkXubEFrhISiqOXEiKkBUrPlcXlb6ZM6SYiIpY4WJoHAIUtNtj6+jwpwKqDsq9pJ86n8h1vAh4W7OxJsYRUZQNFPAd1Fh9QfUHRVJ8q6C0YpRf805Kez7+hjP7xAUqW+I76bATzd/9HXuFgjUHRUH6UYrLlLe3IqzJH8WNAHT7Q5BUf0FqtRhtZO+0G3TDXVHxd35/FchS8XH/bXlt5T7ROiFt3oZXt3e3joKedIGLn+l/Eeuz/qLkU1eoBu9WxT66TqPfODVvP9A83mLTzqepozdL7/nrf0nBEUsldq4m/4CdPcFoqLeqMi9+QIX/c+yyvrnSEzTzcs6qOBYXFe+7FZQUMUoxUOfcu4uQve/QFTU6bo/hxdfnc+LRxyH0b0/R+lubexV9vMbnRAUaWXFxzuHoTl3m+Ms+k+BgktUUKarWDYvKBq6KK0qLHry5FGdM5O+RAXF+dl5Gas80s7s8TOHoXnH+bKMz7Jcqz9IMfNIxESMUKTBHTR9yhmGm/6XkOcFxEgFOz0PR3E7MkYo2jN1CAZjz3bnMVJBCthgS0wIirQ6QvHeYRAViAqyjTlNdsWMWx6tW6T8DWCIGebE7Y9Ue6vj0GZ9MUKRYdz6uHEYBuMoJuXGSAVbvsaKCUExCKt46ufQnFr5ISrYivex26+gyPBue/zqMGRI8yk8jE1UkI0vET1zGGIORTzrgzS/s+ahwxBzKsiG5iqN3eoQFDFaYZLmQLyOZWyigk3E+khMxC0PMjFkOhhjhyBuf5A1r+iYiAlBgQtRBvj0Wdo/lz86FHakRVCICuCl5/IkyblDISYQFLuOikuHAtLCXghWcmWjEzDFhKDgEVHh0w3Ub5bu0dk2shMTCAqfboC8dBXXKEYe1+Hc0lBBwfM/3fzi001ae0AcGeTuuON4OOBL/GpL7diHgqxjZcBFrG9vwT9dEAdvlG5DO+dzHr3HxESMxwgFa/t0M/LpJi3c+xUTLJ3PecotjpGYEBSs31mSf1lamppvYcH98/l17FmRB0Ylfo5bHHHLg2zp6ZVn6R46hed4kOp3UJ3FbZCkG7mZCYkYoWCrn3YPk/zboagmACE/WAnyto/PDPT2xuv+g5KYiBEKsrNJm2fx1NIU/EjlicNAnrZsfJphPDTwsr9+LbzsgoLywmISt0LikcqkjVsh00Y/LJynG2k14VJQkLIfozxNN8x+4HCICZo5p6epe57Fdbols/N0q9cQFKSuNe/TdKMW4iJbvc0xFRNkMyORk4ri4ibdPjrzuK2BoGguLsZmk2/04nkWS0TZXlyM730dFDQ6t+hDQkQgKNL+EOq4j4y7P827yIuHci13o4TAONzieX2d7vbFIt18iIVzAEFB+ovQfn8hurtAHToseWgH0+W9CymUfF7f//Prf/3Y9/sqX5a5xugDggIAiI2tAABBAQAICgAAQQEACAoAQFAAAIICAEBQAACCAgAQFAAAggIAEBQAgKAAAAQFAICgAAAEBQAgKAAAQQEAICgAAEEBAAgKAEBQAAAICgBAUAAAggIAEBQAAIICABAUAICgAAAEBQCAoAAABAUAICgAAEEBACAoAABBAQAICgBAUAAACAoAQFAAAIICABAUAACCAgAQFACAoAAABAUAgKAAAAQFACAoAIAm/RcS+aHdG/7wGgAAAABJRU5ErkJggg==';
  function logoForSide(id,side,src=defaultLogo){
    const def=definitions.find(d=>d.id===id)||definitions[0];
    if(src!==defaultLogo)return src;
    return (side==='front'?def.light:def.backLight)?defaultLogo:whiteLogo;
  }
  const backgroundFiles={neon:'card-01',sky:'card-02',orbit:'card-03',glass:'card-04',electric:'card-05',geometry:'card-06','metal-back':'card-07','metal-front':'card-08','violet-wave':'card-09',violet:'card-10','ocean-back':'card-11','ocean-front':'card-12',soft:'card-15',teal:'card-16',blank:'card-17'};
  for(const def of additions)backgroundFiles[def.id]=def.id;
  for(const style of Object.keys(cleanReferenceBackgrounds))backgroundFiles[style]=style;
  function background(style){return originals[backgroundFiles[style]];}
  const backgrounds=new Map();
  const preparing=new Map();
  async function prepare(id){
    const def=definitions.find(t=>t.id===id)||definitions[0];
    await Promise.all([...new Set([def.front,def.back])].map(style=>{
      if(background(style).startsWith('data:'))return;
      if(!preparing.has(style))preparing.set(style,(async()=>{
        const response=await fetch(background(style));if(!response.ok)throw new Error('โหลดพื้นหลังไม่สำเร็จ กรุณาลองใหม่');
        const blob=await response.blob(),data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob);});
        originals[backgroundFiles[style]]=data;backgrounds.delete(style);
      })().catch(error=>{preparing.delete(style);throw error;}));
      return preparing.get(style);
    }));
  }
  function build(id,values={},logoHref=defaultLogo,makeId){
    const def=definitions.find(t=>t.id===id)||definitions[0],data={...defaults,...values};let serial=0;makeId=makeId||(()=>id+'-'+(++serial));
    const H=def.height||630;
    const textColor=def.light?'#102536':'#f4f8ff',secondary=def.light?'#35576b':'#c9deef';
    function bg(style){if(!backgrounds.has(style))backgrounds.set(style,background(style));return [{id:makeId(),type:'rect',role:'card-bg',x:0,y:0,w:W,h:H,fill:def.light?'#ffffff':'#121a38',opacity:1,locked:true},{id:makeId(),type:'image',role:'card-bg-image',x:0,y:0,w:W,h:H,href:backgrounds.get(style),originalHref:backgrounds.get(style),opacity:1,locked:true}];}
    function field(list,key,x,y,w,size,color=textColor,align='left',weight=400){list.push({id:makeId(),type:'text',role:'template-text',templateField:key,templateFontSize:size,x,y,w,h:size*1.4,text:String(data[key]??''),fontSize:size,fontFamily:'Prompt, sans-serif',weight,align,fill:color,opacity:1});}
    function logo(list,x,y,w,h,side){const source=logoForSide(def.id,side,logoHref)||defaultLogo;list.push({id:makeId(),type:'image',role:'logo',templateLogo:true,logoSide:side,x,y,w,h,href:source,originalHref:source,opacity:logoHref?1:0,fit:'contain'});}
    function contact(list,key,x,y,w,icon,color=textColor,size=25){list.push({id:makeId(),type:'icon',role:'template-contact-icon',templateContactFor:key,icon:'tm-'+icon,outline:true,x,y:y-25,w:29,h:29,fill:color,opacity:data[key]?1:0});field(list,key,x+48,y,w-48,size,color);}
    const front=bg(def.front),back=bg(def.back),dark=def.backLight?'#102536':def.id==='sky'?'#fff':'#f0f9ff';
    logo(back,365,145,320,175,'back');field(back,'company',525,385,800,82,dark,'center',500);field(back,'tagline',525,435,820,22,'#70dfe0','center',400);
    if(def.layout==='reference'){
      logo(front,755,35,235,130,'front');
      field(front,'company',872,211,290,46,textColor,'center',500);
      field(front,'tagline',872,242,300,13,secondary,'center');
      field(front,'name',85,145,625,54,textColor,'left',600);
      field(front,'title',88,199,620,30,secondary,'left',500);
      if(def.accentLine){
        front.push({id:makeId(),type:'line',x:88,y:235,w:405,h:0,stroke:4,fill:def.accent,opacity:1});
        front.push({id:makeId(),type:'rect',x:88,y:229,w:125,h:12,fill:def.accent,opacity:1});
      }else front.push({id:makeId(),type:'line',x:710,y:315,w:0,h:235,stroke:2,fill:def.accent,opacity:.7});
      const keys=def.accentLine?['address','phone','email','website']:['phone','email','website','address'];
      const glyph={address:'pin',phone:'phone',email:'mail',website:'web'};
      keys.forEach((key,i)=>contact(front,key,88,345+i*69,605,glyph[key],textColor,29));
      if(data.qrHref)front.push({id:makeId(),type:'image',role:'qr',templateQr:true,x:790,y:345,w:190,h:190,href:data.qrHref,originalHref:data.qrHref,opacity:1,fit:'contain'});
    }else if(def.id==='sky'){
      field(front,'name',100,150,590,48,textColor,'left',600);field(front,'title',102,200,580,27,textColor,'left',500);
      front.push({id:makeId(),type:'line',x:100,y:235,w:370,h:0,stroke:3,fill:textColor,opacity:1});
      logo(front,780,65,210,115,'front');field(front,'company',885,235,290,43,textColor,'center',500);field(front,'tagline',885,267,300,13,textColor,'center');
      ['address','phone','email','website'].forEach((k,i)=>contact(front,k,100,365+i*58,635,['pin','phone','mail','web'][i],textColor,25));
      if(data.qrHref)front.push({id:makeId(),type:'image',role:'qr',x:835,y:385,w:160,h:160,href:data.qrHref,originalHref:data.qrHref,opacity:1,fit:'contain',templateQr:true});
    }else if(def.id==='glass'||def.id==='ocean'){
      logo(front,72,70,170,110,'front');field(front,'company',157,216,250,32,textColor,'center',500);field(front,'tagline',157,240,260,11,secondary,'center');
      field(front,'name',970,145,600,43,textColor,'right',500);field(front,'title',970,185,600,23,secondary,'right');
      contact(front,'phone',80,475,430,'phone');contact(front,'email',80,535,430,'mail');contact(front,'address',590,475,425,'pin');contact(front,'website',590,535,425,'web');
    }else if(def.id==='electric'){
      logo(front,755,70,205,120,'front');field(front,'company',860,230,270,35,textColor,'center',500);
      field(front,'name',470,300,410,46,'#2a4c7e','right',500);field(front,'title',470,350,410,24,'#2a4c7e','right');
      front.push({id:makeId(),type:'line',x:510,y:235,w:0,h:185,stroke:1,fill:'#587ca5',opacity:1});
      contact(front,'phone',565,280,445,'phone','#39679b',22);contact(front,'website',565,335,445,'web','#39679b',22);contact(front,'email',565,390,445,'mail','#39679b',22);contact(front,'address',310,510,650,'pin','#39679b',22);
    }else{
      const metal=def.id==='metal';
      logo(front,75,55,140,80,'front');field(front,'company',145,172,250,23,textColor,'center',500);
      field(front,'name',105,320,420,46,textColor,'left',500);field(front,'title',107,365,410,23,metal?'#61bce7':'#64d7e4','left');
      if(!metal)front.push({id:makeId(),type:'line',x:540,y:230,w:0,h:195,stroke:1,fill:'#5c65ae',opacity:.7});
      ['address','email','website','phone'].forEach((k,i)=>contact(front,k,625,260+i*53,375,['pin','mail','web','phone'][i],textColor,19));
    }
    // Give the symbol the space previously occupied by the default brand word.
    // Custom company names keep the original, editable lockup.
    if(!data.company){
      const brandMark=back.find(layer=>layer.templateLogo);
      Object.assign(brandMark,{x:350,y:160,w:350,h:250});
      back.find(layer=>layer.templateField==='tagline').y=445;
      const infoMark=front.find(layer=>layer.templateLogo);
      const company=front.find(layer=>layer.templateField==='company');
      if(infoMark&&company){infoMark.y+=8;infoMark.h+=Math.min(70,company.fontSize+8);}
    }
    return {id:def.id,name:def.name,width:W,height:H,front,back};
  }
  const api={definitions,defaults,defaultLogo,whiteLogo,logoForSide,build,prepare,width:W,height:H,background,backgroundFiles};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.NAMI_EDITABLE_TEMPLATES=api;
})();
