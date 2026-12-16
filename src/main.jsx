import {createRoot} from 'react-dom/client'
import {MotionConfig} from 'motion/react'
import '@fontsource-variable/inter'
import '@fontsource-variable/montserrat'
import './index.css'
import App from './App'
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>)
