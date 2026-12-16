import {useEffect,useRef,useState} from 'react'
import {motion,useInView,animate} from 'motion/react'
export const PRINT=new URLSearchParams(location.search).has('print')
export function R({children,d=0,className='',...p}){
 if(PRINT)return <div className={className} onClick={p.onClick}>{children}</div>
 return <motion.div className={className} initial={{opacity:0,y:36,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{amount:.2}} transition={{duration:.8,delay:d,ease:[.16,1,.3,1]}} {...p}>{children}</motion.div>}
export function N({v,dec=0,pre='',suf=''}){
 const ref=useRef(),on=useInView(ref),[n,set]=useState(PRINT?v:0)
 useEffect(()=>{if(PRINT||!on)return;const a=animate(0,v,{duration:1.6,ease:[.16,1,.3,1],onUpdate:set});return()=>a.stop()},[on,v])
 return <span ref={ref} className="num tabular-nums">{pre}{n.toLocaleString('it-IT',{minimumFractionDigits:dec,maximumFractionDigits:dec,useGrouping:'always'})}{suf}</span>}
export const H=({children})=><R><h2 className="text-3xl md:text-5xl font-bold mb-4">{children}</h2></R>
export const Card=({t,children,d,className=''})=><R d={d} className={'card '+className} whileHover={{scale:1.025}}>{t&&<h3 className="font-bold text-lg mb-1">{t}</h3>}<div className="text-sm opacity-80 leading-relaxed">{children}</div></R>
export const Split=({img,left,children,dark})=><section className={'slide '+(dark?'dark-s':'light-s')}>
 <div className={`lg:w-[68%] ${left?'lg:ml-auto':''}`}>{children}</div>
 <R className={`hidden lg:block absolute inset-y-0 w-[25%] ${left?'left-0':'right-0'}`}><img src={`./${img}.jpg`} alt="" className="h-full w-full object-cover" style={{clipPath:left?'ellipse(100% 75% at 0 50%)':'ellipse(100% 75% at 100% 50%)'}}/></R>
</section>
