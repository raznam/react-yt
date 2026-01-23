import React from "react";
import {FileHeart} from 'lucide-react';

const Card=(props) =>{
    return (
        <div className="card">
        <div className="top">
          <img src='https://www.vectorlogo.zone/logos/amazon/amazon-tile.svg' alt=""/>
          <button>Save <FileHeart size={12}/></button>

        </div>
        <div className="center">
          <h3>{props.company} <span>{props.time}</span> </h3>
          <h2>Senior UI/UX Designer</h2>
          <div className="tag">
            <h3>Part Time</h3>
            <h3>Senior Level</h3>
          </div>

        </div>
        <div className="bottom">
            <div>
              <h3>{props.pay}</h3>
              <p>Mumbai, India</p>
            </div>
            <button>Apply</button>
          </div>

        </div>
    )
}

export default Card