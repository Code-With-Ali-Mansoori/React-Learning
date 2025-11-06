import Left from "../body/left.jsx";
import Right from "../body/right.jsx";

let cardsStyle = [
  {
    img : "https://i.pinimg.com/originals/07/33/ba/0733ba760b29378474dea0fdbcb97107.png",
    tag : "Served"
  },
  {
    img : "https://as2.ftcdn.net/v2/jpg/03/64/21/11/1000_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg",
    tag : "Delighted"
  },
  {
    img : "https://static.vecteezy.com/system/resources/thumbnails/038/962/461/small_2x/ai-generated-caucasian-successful-confident-young-businesswoman-ceo-boss-bank-employee-worker-manager-with-arms-crossed-in-formal-wear-isolated-in-white-background-photo.jpg",
    tag : "Awesome"
  },
  {
    img : "https://img.freepik.com/premium-photo/professional-males-colleagues-hd-8k-wallpaper-stock-photographic-image_1033957-29162.jpg",
    tag : "Fulfilled"
  },
  {
    img : "https://thumbs.dreamstime.com/b/smile-confidence-portrait-man-office-laptop-working-corporate-project-happy-success-professional-male-275502921.jpg",
    tag : "Desired"
  }
];

const Body = () => (
  <div className='w-full flex'>
    <Left />
    
    {cardsStyle.map((data, index)=>{
      return <Right key={index+1} data={data}/>
    })} 

  </div>
)

export default Body;
