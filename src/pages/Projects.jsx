import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projects/ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const Projects = () => {

  const projectsData = [
    {
      id: 'music-prod',
      title: 'Sonic Layers',
      image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop',
      category: 'Music Production'
    },
    {
      id: 'mind-control',
      title: 'The Subconscious',
      image: 'https://images.unsplash.com/photo-1555679427-1f6dfcce943b?q=80&w=2070&auto=format&fit=crop',
      category: 'Sociology & Brain'
    },
    {
      id: 'game-strategy',
      title: 'Primal Instinct',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
      category: 'Gaming & Strategy'
    },
    {
      id: 'net-sec',
      title: 'Digital Shadows',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop',
      category: 'Security & InfoSec'
    },
    {
      id: 'pjc',
      title: 'PJC',
      image: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
      category: 'Branding'
    },
    {
      id: 'widescape',
      title: 'Widescape',
      image: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
      category: 'Web Design'
    }
  ];

  // Helper function to chunk array into pairs
  const chunkArray = (arr, size) => {
    return Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
      arr.slice(i * size, i * size + size)
    );
  };

  const projectPairs = chunkArray(projectsData, 2);


  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 80%',
        end: 'top -150%',
        scrub: true
      }
    })
  })

  return (
    <div className='lg:p-4 p-2 mb-[20vh] min-h-screen bg-black text-white'>
      <div className='pt-[20vh] pb-[10vh] px-4'>
        <h2 className='font-[font2] lg:text-[12vw] text-7xl uppercase text-[#D3FD50] leading-none'>Selected<br />Works</h2>
      </div>
      <div className='lol flex flex-col gap-4'>
        {projectPairs.map((pair, idx) => (
          <div key={idx} className='hero w-full lg:h-[850px] flex lg:flex-row flex-col lg:gap-4 gap-2'>
            <ProjectCard project={pair[0]} />
            <ProjectCard project={pair[1]} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects