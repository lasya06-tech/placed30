import {Link} from "react-router-dom"
const Home=()=>{
    return(
        <div>
            <h1>Welcome to the Home Page</h1>
            <div>
                <button>
                    <Link to="/signup">Signup</Link>
                </button>
                <button>
                    <Link to="/login">Login</Link>
                </button> 
            </div>
        </div>
    )
}

export default Home