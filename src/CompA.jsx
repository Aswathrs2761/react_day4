import React, { useEffect } from 'react';
import { useState } from 'react'

const CompA = () => {

    console.log("Outside useEffect");
    

    // UseEffect syntax
    useEffect(()=>{
        //Mounting phase
        const Interval = setInterval(()=>{
            console.log("Data Fetching")
        },2000)
        //Unmounting phase
        return()=>{
            console.log("Clear up")
            clearInterval(Interval)
        }

    })


    return (
        <div>
            <h1>Hello World</h1>

        </div>
    );
};

export default CompA;