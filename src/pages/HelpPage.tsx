import {useNavigate} from 'react-router';

export const HelpPage = () => {
    const navigate = useNavigate();

    const goToAbout = () => {
        navigate('/about');
    }
    return (

        <div>
            <h1>
            Thats my HelpPage
            </h1>
              <button onClick={goToAbout}>Go to About Page</button>

        </div>
    ) 
}  

