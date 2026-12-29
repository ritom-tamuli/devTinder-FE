import axios from 'axios';
import { BASE_URL } from '../utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { addFeed } from '../utils/feedSlice';
import { useEffect } from 'react';
import UserCard from './UserCard';

const Feed = () => {

    const dispatch = useDispatch();
    const feedData = useSelector(store => store.feed);

    const getFeed = async () => {
        const feedData = await axios.get(BASE_URL + "/user/feed", {
            withCredentials: true
        });
        dispatch(addFeed(feedData.data));
    };

    useEffect(() => {
        getFeed();
    }, []);

    if(!feedData || feedData.length === 0) return <h1 className='m-16 p-4 rounded-box shadow-md'>You are all set. Swiped through all available users.</h1>;
    return (
        <div className='my-16 flex flex-col items-center gap-6'>
            {feedData &&                
                <UserCard user={feedData[0]}/>
            }
        </div>
    )
}

export default Feed;