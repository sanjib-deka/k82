import React from 'react';

const PagePlaceholder = ({ title }) => (
    <div className="w-full h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-4xl font-bold uppercase tracking-tighter">{title}</h1>
    </div>
);

export const About = () => <PagePlaceholder title="About" />;
export const Studio = () => <PagePlaceholder title="Studio" />;
export const Contact = () => <PagePlaceholder title="Contact" />;
export const Experiments = () => <PagePlaceholder title="Experiments" />;
export const Gaming = () => <PagePlaceholder title="Gaming" />;
export const ProjectDetails = () => <PagePlaceholder title="Project Details" />;
