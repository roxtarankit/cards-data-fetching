// var arr=
//     [
//         {
//             user:'Sarthak',
//             age:28,
//             city:'Bhopal',
//         },
//         {
//             user:'Ankit',
//             age:30,
//             city:'Dehradun',
//         },
//         {
//             user:'Shubham',
//             age:25,
//             city:'Mumbai',
//         },
//         {
//             user:'Kumar',
//             age:28,
//             city:'Indore',
//         },
//         {
//             user:'Singh',
//             age:25,
//             city:'Kolkata',
//         }
//     ]

// arr.forEach(function(elem){
//     console.log(elem.user)
// })


const users = [
  {
    fullname: "Emma Johnson",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    profession: "UI/UX Designer",
    description: "Creative UI/UX designer with 5+ years of experience designing user-friendly digital products and mobile applications.",
    tags: ["UI Design", "Figma", "User Research", "Prototyping"]
  },
  {
    fullname: "Michael Chen",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    profession: "Software Engineer",
    description: "Full-stack developer specializing in JavaScript, React, and Node.js with a passion for scalable web applications.",
    tags: ["JavaScript", "React", "Node.js", "Web Development"]
  },
  {
    fullname: "Sophia Martinez",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    profession: "Digital Marketer",
    description: "Results-driven digital marketer experienced in SEO, content marketing, and social media strategy.",
    tags: ["SEO", "Content Marketing", "Analytics", "Social Media"]
  },
  {
    fullname: "David Wilson",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    profession: "Data Scientist",
    description: "Data scientist with expertise in machine learning, data visualization, and predictive analytics.",
    tags: ["Python", "Machine Learning", "Data Analysis", "AI"]
  },
  {
    fullname: "Olivia Brown",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    profession: "Product Manager",
    description: "Product manager focused on building customer-centric products and leading cross-functional teams.",
    tags: ["Product Strategy", "Agile", "Leadership", "Roadmapping"]
  }
];

var sum=''

users.forEach(function(elem){
     sum=sum+ `<div class="card">
            <img src="${elem.image}" alt="">
            <h3>${elem.fullname}</h3>
            <h4>${elem.profession}</h4>
            <p>${elem.tags}</p>
        </div> `
})

var main=document.querySelector('main')

main.innerHTML=sum