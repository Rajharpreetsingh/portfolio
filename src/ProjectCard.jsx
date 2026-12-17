
import React from 'react'; 
import { Card } from 'primereact/card';
import './Styles/Projects.css';


export default function ProjectCard() {
  

    const projects=[
        {
            id:1,name:"Pg Management System",
            des:"A full-stack web app for managing PG , tenant registration ,room allocations, & occupancy records using PHP and MySQL.",

            img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmbPjQkCLHav_74pmAk0zuwfJppf0np15JN-RaWU1AlA&s=10",
            
            url:"https://github.com/Rajharpreetsingh/PgManagementSystem"
        }
            
            ,

        {
            id:2,name:"Java IDE Using Python",
            des:"A Python-based desktop application built with Custom Tkinter for writing, editing, and executing Java programs.",
            img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvO68seZRI1NwEbIG2_iqeu8MGEfWRgmyGOOYsmmdIPQ&s=10",
            url:"https://github.com/Rajharpreetsingh/JForge_IDE"
        }
        ,

        {
            id:3,name:"Movie Explorer Website",des:"A responsive web application that enables users to search, discover, and explore movies along with their details.",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSapusS8HXBbMVvBLHmDkmELDSKfpO5Hdu4AAkcMeanmA&s=10",
        url:"https://github.com/Rajharpreetsingh/Movie_Explorer_React_App"
        }
        ,
        
        {
            id:4,name:"CV_Scope",des:"AI CV Analyzer – Project Description AI CV Analyzer is an intelligent resume evaluation system that automatically analyzes a candidate’s CV and provides structured feedback based on skills, experience, and job relevance. It uses AI-driven text processing to extract key information such as education, technical skills, projects, and achievements, helping users understand how well their resume matches industry standards.",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE3kqjVUs0sIlWHhf2Qn_BecogoFqIkox9QPKVkCjoJA&s",
        url:"https://github.com/Rajharpreetsingh/CVscope_AI_CV_ANALYZER"
        }

        
        
        
    ];

    

    return (

        <div className="card flex justify-content-center">
       
            <Card title="Projects"  className="md:w-25rem" >
                <div className="container">
              {
                projects.map((project)=>{
                    return(
                   <div key={project.id} className="pcard">
                       <br></br>
                        <img src={project.img} className="img_s"></img>
                   
                        <h4>  {project.name}</h4>
                 
                       
                          <a href={project.url}>
                          <button type="button" value="View on Github" className="gb">
                            <div  className="vgit">
                                <img src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/github-white-icon.png"  className="gi"></img>
                                <span className="lab">View on Github</span>
                            </div>
                            
                           </button>
                           </a>
                    </div>
                    )
                })

              }
              </div>
            </Card>
            
            
        </div>
    )
}
        