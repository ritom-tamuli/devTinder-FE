import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRequest, removeRequest } from "../utils/requestSlice";


const ConnectionRequests = () => {

    const dispatch = useDispatch();
    const requests = useSelector( store => store.request);

    const fetchRequests = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/requests/received", {
                withCredentials: true
            });
            dispatch(addRequest(res.data.data));
        } catch (error) {
            console.error("Error reviewing request:", err.response?.data || err.message);
        }
    };

    const handleRequest = async (type, reqId) => {
        try {
            const res = await axios.post(BASE_URL + `/request/review/${type}/${reqId}`, {}, {
                withCredentials: true
            });
            dispatch(removeRequest(reqId));
        } catch (err) {
            console.error("Error reviewing request:", err.response?.data || err.message);
        }
    }

    useEffect(() => {
        fetchRequests();
    }, []);

    if(!requests || requests.length === 0) return <h1 className='m-16 p-4 rounded-box shadow-md'>No pending requests</h1>;

    return (
        <div>
            <ul className="m-12 list bg-base-100 rounded-box shadow-md">
  
                <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">Connection Requests</li>
                
                {
                    requests.map((req) => {
                        const {firstName, lastName, age, gender, about, photoUrl } = req.fromUserId;

                        return (
                             <li key={req._id} className="list-row">
                                <div><img className="size-10 rounded-box" alt="Tailwind CSS list item" src={photoUrl}/></div>
                                <div>
                                <div>{firstName} {lastName}</div>
                                <div className="text-xs uppercase font-semibold opacity-60">{about}</div>
                                </div>
                                <button title="Reject" className="btn btn-square btn-ghost" onClick={() => handleRequest("rejected", req._id)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bf1616" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                </button>
                                <button title="Accept" className="btn btn-square btn-ghost" onClick={() => handleRequest("accepted", req._id)}>
                                    <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0c9628" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-label="Correct">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </button>
                            </li>
                        )
                    })
                }
                
                
            </ul>
        </div>
    );
}

export default ConnectionRequests