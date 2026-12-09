import React, { useEffect } from 'react'
import Navbar from './Navbar';
import { Outlet, useNavigate } from 'react-router';
import Footer from './Footer';
import axios from 'axios';
import { BASE_URL } from '../utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '../utils/userSlice';

const Body = () => {
    const dispath = useDispatch();
    const navigate = useNavigate();
    const userData = useSelector(store => store.user);
    console.log(userData)

    const fetchUser = async () => {
        try {
            const res = await axios.get(BASE_URL+"/profile/view", {
                withCredentials: true
            });
            dispath(addUser(res.data));
        } catch (error) {
            if(error.status === 401) {
                navigate("/login")
            }
            console.log("Error - ", error);
        }
    };

    useEffect(() => {
        if(!userData) {
            fetchUser();
        }
    }, []);

    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    )
}

export default Body