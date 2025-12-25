import React from 'react'
import { Link } from 'react-router-dom';

const ProjectCard = ({ project, index }) => {
    if (!project) return <div className='lg:w-1/2 h-full'></div>;

    return (
        <div className='lg:w-1/2 group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full block'>
            <Link to={`/projects/${project.id || 'upcoming'}`} className='block h-full w-full'>
                <img className='h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500' src={project.image} alt={project.title} />
                <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute top-0 flex flex-col items-center justify-center left-0 h-full w-full bg-black/40'>
                    <h2 className='uppercase text-5xl lg:text-7xl font-[font2] text-[#D3FD50] mb-2'>{project.title}</h2>
                    <span className='uppercase text-sm tracking-widest text-white border border-white px-4 py-1 rounded-full'>{project.category || 'Project'}</span>
                </div>
            </Link>
        </div>
    )
}

export default ProjectCard