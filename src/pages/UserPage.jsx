import React, { useEffect, useState } from 'react'
import Api from '../api/Index';

const UserPage = () => {
    const [user, setUser] = useState([]);

    const getUser = async () => {
        await Api.get('/users')
            .then(response => {
                setUser(response.data);
                console.log(response.data);
            })
            .catch(error => {
                console.log(error);
            })
    }

    useEffect(() => {
        getUser();
    }, []);

    return (
        <div>
            <h1>Daftar User</h1>
            {user.length > 0 ? (
                <ul>
                    {user.map(item => (
                        <li key={item.id}>
                            {item.name.firstname} {item.name.lastname} - {item.email}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Maaf user tidak tersedia</p>
            )}
        </div>
    )
}

export default UserPage