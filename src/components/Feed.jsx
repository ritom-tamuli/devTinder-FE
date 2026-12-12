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

    return (
        <div className='my-16 flex flex-col items-center gap-6'>
            {feedData && 
                feedData.map((user) => 
                    <UserCard user={user}/>
            )}
        </div>
    )
}

export default Feed;