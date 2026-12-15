import React, { useEffect, useState } from 'react'
import UserCard from './UserCard'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios';
import { BASE_URL } from '../utils/constants';
import { addUser } from '../utils/userSlice';

const EditProfile = () => {

    const userData = useSelector(store => store.user);
    // const { firstName, lastName, emailId, age, about, photoUrl } = userData;
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [about, setAbout] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [error, setError] = useState("");
    const [showToast, setShowToast] = useState(false);

    const dispatch = useDispatch();

    const updateProfile = async () => {
        setError("");
        try {
            const res = await axios.patch(BASE_URL + "/profile/edit", { 
                firstName, 
                lastName,  
                age,
                gender, 
                about, 
                photoUrl 
            }, {
                withCredentials: true
            });
            dispatch(addUser(res?.data?.data));
            setShowToast(true);
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
        } catch (error) {
            setError(error?.response?.data);
        }
    };

    useEffect(()=> {
        if(!userData) {
            return;
        }
        setFirstName(userData.firstName);
        setLastName(userData.lastName);
        setAbout(userData.about);
        setGender(userData.gender);
        setAge(userData.age);
        setPhotoUrl(userData.photoUrl);
    }, [userData]);

    return (
        <>
            <div className="flex flex-row card card-border bg-base-100 w-200">
                <div className="card-body">
                    <h2 className="card-title">Edit Profile</h2>
                    <p>Update your profile info here and see how others see your profile card.</p>
                    <fieldset className="fieldset">
                        <label className="label" htmlFor="firstName">First Name</label>
                        <input value={firstName} onChange={(e) => setFirstName(e.target.value)} type="text" id="firstName" className="input" placeholder="First Name" />
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label" htmlFor="lastName">Last Name</label>
                        <input value={lastName} onChange={(e) => setLastName(e.target.value)} type="text" id="lastName" className="input" placeholder="Last Name" />
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label" htmlFor="age">Age</label>
                        <input value={age} onChange={(e) => setAge(e.target.value)} type="number" id="age" min="10" max="90" className="input validator" placeholder="Age" />
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label" htmlFor="gender">Gender</label>
                        <input value={gender} onChange={(e) => setGender(e.target.value)} type="text" id="gender" className="input" placeholder="Gender" />
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label" htmlFor="url">Photo URL</label>
                        <input value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} type="url" id="url" className="input" placeholder="http://....." />
                    </fieldset>
                    <fieldset className="fieldset">
                        <legend className="label">About</legend>
                        <textarea onChange={(e) => setAbout(e.target.value)} value={about} className="textarea h-24" placeholder="About"></textarea>
                    </fieldset>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary" onClick={updateProfile}>Save</button>
                    </div>
                    {error && <p className='text-red-500'>{error}</p>}
                </div>
                <div className='card-body'>
                    <UserCard 
                        user={{ firstName, lastName, age, gender, about, photoUrl }}
                    />
                </div>
            </div>
            {showToast && 
                <div className="toast toast-top toast-end mt-16">
                    <div className="alert alert-success">
                        <span>Profile updated successfully</span>
                    </div>
                </div>
            }
        </>
    )
}

export default EditProfile