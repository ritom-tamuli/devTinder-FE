import axios from 'axios';
import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router';
import { BASE_URL } from '../utils/constants';

const Login = () => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [emailId, setEmailId] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [isLoginPage, setIsLoginPage] = useState(true);

    const handleLogin = async () => {
        try {
            const res = await axios.post(BASE_URL + "/login", {
                emailId,
                password
            }, {
                withCredentials: true
            });
            dispatch(addUser(res.data.data));
            navigate("/");
        } catch (error) {
            setError(error?.response?.data);
        }
    };

    const handleSignUp = async () => {
        try {
            const res = await axios.post(BASE_URL + "/signup", {
                firstName,
                lastName,
                emailId,
                password
            }, {
                withCredentials: true
            });
            dispatch(addUser(res.data.data));
            navigate("/profile");
        } catch (error) {
            setError(error?.response?.data);
        }
    };

    return (
        <div className="card lg:card-side bg-base-100 shadow-sm w-3xl h-150 my-10 mx-auto flex">
            <figure className='flex-3'>
                <img
                src="https://cdn.dribbble.com/userupload/41987951/file/original-0ac32f9d2e61208a174ceb366161e9e7.gif"
                alt="Album" />
            </figure>
            <div className="card-body flex-2 justify-center gap-5">
                <h1 className="card-title font-bold text-2xl">{isLoginPage ? "Login" : "Sign Up"}</h1>
                <p className='grow-0'>{isLoginPage ? "Ready to enter the world of Developers!" : "Join in the DevTinder community now." }</p>

                {!isLoginPage && (
                <>
                <label className="input validator">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                        >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                        </g>
                    </svg>
                    <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" required />
                </label>
                <div className="validator-hint hidden">Enter a valid first name</div>

                <label className="input validator">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                        >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                        </g>
                    </svg>
                    <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name" required />
                </label>
                <div className="validator-hint hidden">Enter a valid last name</div>
                </>
                )}


                <label className="input validator">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                        >
                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                        </g>
                    </svg>
                    <input type="email" value={emailId} onChange={(e) => setEmailId(e.target.value)} placeholder="mail@site.com" required />
                </label>
                <div className="validator-hint hidden">Enter valid email address</div>

                <label className="input validator">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                    >
                    <path
                        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
                    ></path>
                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                    </g>
                </svg>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Password"
                    minLength={8}
                    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                    title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                />
                </label>
                <p className="validator-hint hidden">
                    Must be more than 8 characters, including
                    <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
                </p>

                {error && <p className='text-red-600'>{error}</p>}
                <div className="card-actions justify-end">
                    <button onClick={isLoginPage ? handleLogin : handleSignUp } className="btn btn-primary">{isLoginPage ? "Login" : "Sign Up"}</button>
                </div>
            </div>
            <div>
                <p className='px-6 pb-6 cursor-pointer hover:underline' onClick={() => setIsLoginPage(!isLoginPage)}>{isLoginPage ? "Don't have an account? Sign up" : "Already have an account? Log in"}</p>
            </div>
        </div>
    )
}

export default Login