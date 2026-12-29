import axios from 'axios';
import React from 'react'
import { BASE_URL } from '../utils/constants';
import { useDispatch } from 'react-redux';
import { removeUserFromFeed } from '../utils/feedSlice';

const UserCard = ({user}) => {

    const { _id, firstName, lastName, about, age, gender,photoUrl } = user;
    const dispatch = useDispatch();


    const handleSendRequest = async (status, userId) => {
        try {
            const res = await axios.post(BASE_URL + `/request/send/${status}/${userId}`, {}, {
                withCredentials: true
            });
            dispatch(removeUserFromFeed(userId));
        } catch (error) {
            console.error("Error reviewing request:", err.response?.data || err.message);
        }
    };


    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
                <img
                src={photoUrl}
                alt="profile photo"
                className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center gap-4">
                <h2 className="card-title">{firstName + " " + lastName}</h2>
                <p>{age + ", " + gender}</p>
                <p>{about}</p>
                <div className="card-actions">
                <button className="btn btn-error" onClick={() => handleSendRequest("ignored", _id)}>Ignore</button>
                <button className="btn btn-success" onClick={() => handleSendRequest("interested", _id)}>Interested</button>
                </div>
            </div>
        </div>
    )
}

export default UserCard