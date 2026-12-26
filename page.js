
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const chart=document.querySelector('#savings figure')
 const observer=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 observer.disconnect()
 chart.querySelectorAll('span').forEach((bar,i)=>bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:950,delay:i*160,fill:'backwards',easing:'ease-out'}))
 },{threshold:0.35})
 observer.observe(chart)
}


document.querySelector('#copy').onclick=async()=>{let status=document.querySelector('[role=status]');try{await navigator.clipboard.writeText('contact@haytham.me');status.textContent=' Email copied'}catch{status.textContent=' Select the address above to copy it manually.'}}
