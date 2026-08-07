import React from 'react';
import { Users, Github, Linkedin, Mail, Sparkles, Cpu } from 'lucide-react';
import Container from '../components/layout/Container';
import GlassCard from '../components/common/GlassCard';

export const TeamPage = () => {
  const teamMembers = [
    {
      name: 'Harshprasad',
      role: 'Lead AI Engineer & Backend Architect',
      bio: 'Specialist in Computer Vision, Deep Learning CNN architectures, and FastAPI backend engineering.',
      avatar: '👨‍💻',
    },
    {
      name: 'AI Engineering Team',
      role: 'Full Stack & ML Systems',
      bio: 'Dedicated to building production-ready assistive technology, real-time inferencing, and responsive web applications.',
      avatar: '🚀',
    },
  ];

  return (
    <Container className="space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 font-sans">
          Meet the <span className="gradient-text">Engineering Team</span>
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          The minds behind the ASL Detection real-time computer vision engine and web platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {teamMembers.map((member, i) => (
          <GlassCard key={i} className="p-8 text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-brand-500/10 border border-brand-500/30 mx-auto flex items-center justify-center text-4xl shadow-xl">
              {member.avatar}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100">{member.name}</h3>
              <p className="text-xs font-semibold text-brand-400 mt-0.5">{member.role}</p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{member.bio}</p>
          </GlassCard>
        ))}
      </div>
    </Container>
  );
};

export default TeamPage;
