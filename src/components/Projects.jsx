import React from 'react';

const ProjectCard = ({ title, category }) => (
    <div className="group relative w-full aspect-[4/3] bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm transition hover:bg-white/10 cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="absolute bottom-6 left-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500">
            <p className="text-sm text-gray-400 mb-1 tracking-widest uppercase">{category}</p>
            <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
    </div>
);

const Projects = () => {
    return (
        <div className="relative w-full bg-[#121212] py-32 px-6 md:px-20 z-20">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-20 tracking-tighter">
                    Selected Work <span className="text-gray-600">2024-25</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <ProjectCard title="Neon Nexus" category="Web Experience" />
                    <ProjectCard title="Aether Lens" category="Product Design" />
                    <ProjectCard title="Orbit UI" category="Design System" />
                    <ProjectCard title="Quantum Drift" category="WebGL Experiment" />
                </div>

                <div className="mt-20 border-t border-white/10 pt-10 flex justify-between items-center text-gray-500 text-sm">
                    <p>&copy; 2026 Harshren Bachhav</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition">Twitter</a>
                        <a href="#" className="hover:text-white transition">LinkedIn</a>
                        <a href="#" className="hover:text-white transition">GitHub</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;
