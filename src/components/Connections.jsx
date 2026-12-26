import axios from 'axios';
import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { addConnection, removeConnection } from '../utils/connectionSlice';

const Connections = () => {

    const connections = useSelector(store => store.connection);
    const dispatch = useDispatch();

    const fetchConnections = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/connections", {
                withCredentials: true
            });
            dispatch(addConnection(res.data.data));
        } catch (error) {
            //handle error
        }
    };

    useEffect(() => {
        fetchConnections();
    }, []);

    //if(!connections) return null;

    if(!connections || connections.length === 0) return <h1 className='m-16 p-4 rounded-box shadow-md'>No connections found</h1>;


    return (
        <div className='m-16'>
            <ul className="list bg-base-100 rounded-box shadow-md">
            
                <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">Your current connections</li>
                
                {connections.map( connection => <li className="list-row">
                    <div><img className="size-10 rounded-box" alt="Tailwind CSS list item" src={connection.photoUrl}/></div>
                    <div>
                    <div>{connection.firstName + " " + connection.lastName}</div>
                    <div className="text-xs uppercase font-semibold opacity-60">{connection.about}</div>
                    </div>
                    <button className="btn btn-square btn-ghost" title="Remove connection">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bf1616" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </li>)}
                
            </ul>
        </div>
    )
}

export default Connections
   