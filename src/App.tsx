import NewsHome from "./Shooting/home";
import HeroSection from "./Shooting/trending";
import Fashion from "./Shooting/fashion";
import Footer from "./Shooting/footer";
import NewsGrid from "./Shooting/grid";
function App() {
  return (
    <div className="App">
      <NewsHome />
      <HeroSection ></HeroSection>
      <Fashion ></Fashion>
      <NewsGrid ></NewsGrid>
      <Footer ></Footer>
      
    </div>
  )
}
export default App