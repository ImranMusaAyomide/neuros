import React from 'react'
import './Feature.css'
import Brain from "./assets/brain.svg"
import House from "./assets/house.svg"
import Store from "./assets/store.svg"


const Feature = () => {
  return (
    <section className='general-background'>
        <div className='top-card'>
            <div className='flex'>
                <h1>74% of GPUs</h1>
                <p>sit around idle, wasting money</p>
            </div>
            <div className='flex'>
                <h1>89% of teams</h1>
                <p>can't track GPU spend by project</p>
            </div>
            <div className='flex'>
                <h1>74% of GPUs</h1>
                <p>average Neurox install time</p>
            </div>
        </div>

        <main className='card-container'>
            <h1>Advanced Monitoring Features</h1>
            <div className='card-space'>
                <div>
                    <img src={Brain} alt="" />
                    <h1>Purpose-Built Dashboards</h1>
                    <p>Stop cobbling s****y dashboards together. Metrics alone aren't enough.</p>
                </div>
                <div>
                    <img src={House} alt="" />
                    <h1>Purpose-Built Dashboards</h1>
                    <p>Stop cobbling s****y dashboards together. Metrics alone aren't enough.</p>
                </div>
                <div>
                    <img src={Store} alt="" />
                    <h1>Purpose-Built Dashboards</h1>
                    <p>Stop cobbling s****y dashboards together. Metrics alone aren't enough.</p>
                </div>
            </div>
        </main>
   
    </section>
  )
}

export default Feature
