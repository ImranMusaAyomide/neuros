import React from 'react'
import './Work.css'
import Mark from './assets/mark.svg'

const Work = () => {
  return (
    <section className='work-section'>
        <h1>How Neurox Works</h1>
        <main>
        <div className='lay'>
            <span>1</span>
            <h1>Install Neurox</h1>
            <p>Install a free, self-hosted deployment of a single, combined Neurox Control + Workload cluster. Up to 64 GPUs free.</p>
            <span>help install neurox-control
                oci;//ghcr.io/neuroxhq/help-charts/neurox-ocntrol -- namespace neurox --set workload.enabled=true</span>
                <button>Install Neurox</button>
        </div>
        <div className='lay'>
            <span>2</span>
            <h1>Connect GPU Clusters</h1>
            <p>Our agent automatically discovers and identifies your GPU hardware.</p>
            <span>
                <img src={Mark} alt="" /> Auto-discovery of GPU hardware
            </span>
            <span>
                <img src={Mark} alt="" /> Auto-discovery of GPU hardware
            </span>
            <span>
                <img src={Mark} alt="" /> Auto-discovery of GPU hardware
            </span>
                <button>Install Neurox</button>
        </div>            
        <div className='lay'>
            <span>3</span>
            <h1>Connect GPU Clusters</h1>
            <p>Our agent automatically discovers and identifies your GPU hardware.</p>
            <span>
                <img src={Mark} alt="" /> Auto-discovery of GPU hardware
            </span>
            <span>
                <img src={Mark} alt="" /> Auto-discovery of GPU hardware
            </span>
            <span>
                <img src={Mark} alt="" /> Auto-discovery of GPU hardware
            </span>
                <button>Install Neurox</button>
        </div>            
        </main>
    </section>
  )
}

export default Work
