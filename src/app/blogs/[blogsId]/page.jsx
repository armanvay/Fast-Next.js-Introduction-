import React from 'react';

  const blogs = [
    {
      id: 1,
      title: "Getting Started with Next.js",
      author: "Arman",
      category: "Web Development",
      date: "2026-04-08",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      description:
        "Learn the basics of Next.js, including routing, layouts, and page components for modern web applications.",
    },
    {
      id: 2,
      title: "Understanding React Hooks",
      author: "Arman",
      category: "React",
      date: "2026-04-07",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      description:
        "A beginner-friendly guide to useState, useEffect, and useContext with practical examples.",
    },
    {
      id: 3,
      title: "Why Tailwind CSS is Awesome",
      author: "Arman",
      category: "CSS",
      date: "2026-04-06",
      image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
      description:
        "Explore how Tailwind CSS helps build modern, responsive, and clean UI designs faster.",
    },
    {
      id: 4,
      title: "Deploying Projects with Vercel",
      author: "Arman",
      category: "Deployment",
      date: "2026-04-05",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      description:
        "Step-by-step guide to deploy your React and Next.js projects easily using Vercel.",
    },
  ];

const BlogDetillsPage = async({ params }) => {
   const { blogsId } = await params;
   
const blog =blogs.find(bolg =>bolg.id ===parseInt(blogsId))
   console.log("show me",blog)
   
  return (
    <div>
      <h4 className="text-3xl font-bold">BlogDeills Comming son </h4>
      {
        blog && <div>
            <h2 className='font-bold text-3xl'>{blog.category}</h2>
            <p>{blog.description}</p>
        </div>
      }
    </div>
  );
};

export default BlogDetillsPage;