import React from 'react'
import './index.css'
import Card from "./components/Card";

const App = () => {

  let users = [
    {
      userimage: "https://img.freepik.com/free-photo/curious-girl-home-clothes-posing-floor-indoor-photo-brunette-pretty-woman_197531-14050.jpg",
      username: "Sophie Bennet",
      userdescription: "Product Designer who focus on Simplicity & Usability",
      userfollowers: 312,
      userpost: 48
    },
    {
      userimage: "https://img.freepik.com/free-photo/portrait-young-beautiful-woman-with-curly-hair_176420-4248.jpg",
      username: "Emily Carter",
      userdescription: "UI/UX Designer passionate about clean and minimal interfaces",
      userfollowers: 528,
      userpost: 73
    },
    {
      userimage: "https://img.freepik.com/free-photo/attractive-young-businessman-suit_273609-7521.jpg",
      username: "James Miller",
      userdescription: "Full Stack Developer building scalable web applications",
      userfollowers: 194,
      userpost: 31
    },
    
    {
      userimage: "https://img.freepik.com/free-photo/smiley-woman-posing-outdoors_23-2148783443.jpg",
      username: "Aria Patel",
      userdescription: "Brand Strategist helping startups find their visual identity",
      userfollowers: 841,
      userpost: 110
    }
  ]

  return (
    <div className='h-full w-full gap-10 bg-[rgb(66,59,32)] flex items-start justify-between py-5 px-10 flex-wrap'>
      {users.map(function(val){
         return <Card username={val.username} userimage={val.userimage} userdescription={val.userdescription} userfollowers={val.userfollowers} userpost={val.userpost} />
      })}
    </div>
  )
}

export default App