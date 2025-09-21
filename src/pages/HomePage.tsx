import { useNavigate } from "react-router";
function HomePage() {
const navigate = useNavigate();

 

  const goToAbout = () => {
        navigate('/about');
  }

    return (
        <div>
            <h1>Thats my HomePage</h1>
              <button onClick={goToAbout}>Go to About Page</button>
        
        </div>
    )
         }   
export default HomePage;