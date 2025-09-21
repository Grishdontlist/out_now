import {useNavigate} from 'react-router';
function AboutPage() {
    const navigate = useNavigate();

    const goToHelp = () => {
        navigate('/help');
    }
    
    return (
        <div>
           <h1> Thats my AboutPage</h1>
              <button onClick={goToHelp}>Go to Help Page</button>
            
        </div>
    )   
}   

export default AboutPage;
    