import Card from './components/card'  
import Navbar from './components/navbar'
import Educard from './components/educard';
import Searchbar from './components/searchbar';
import Footer from './components/footer';
function App (){

  const jobOpenings = [
  {
    companyLogo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png",
    companyName: "Google",
    post: "Software Engineer Intern",
    tag1: "Internship",
    tag2: "Junior level",
    salaryUsdPerHour: 45
  },
  {
    companyLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    post: "SDE Intern",
    tag1: "Internship",
    tag2: "Junior level",
    salaryUsdPerHour: 40
  },
  {
    companyLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    post: "Software Engineering Intern",
    tag1: "Internship",
    tag2: "Junior level",
    salaryUsdPerHour: 42
  },
  {
    companyLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    post: "Software Engineering Intern",
    tag1: "Internship",
    tag2: "Junior level",
    salaryUsdPerHour: 43
  },
  {
    companyLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    post: "Software Engineer (New Grad)",
    tag1: "Full-time",
    tag2: "Junior level",
    salaryUsdPerHour: 55
  },
  {
    companyLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    post: "Software Engineer (Early Career)",
    tag1: "Full-time",
    tag2: "Junior level",
    salaryUsdPerHour: 60
  }
];
      


  return ( <div className='main-parent'>
      <Card/>
    <Navbar/>
    <Searchbar/>
    <Educard/>
    <Footer/>
 
</div>
    
  )
}
export default App