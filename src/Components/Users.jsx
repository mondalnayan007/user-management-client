import React from 'react';

const Users = () => {

    const handleUser = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;

        const newUser = {name,email}

        console.log(name, email)
        fetch('http://localhost:3000/users', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newUser),
        })
            .then(res => res.json())
            .then(data => {
                 if(data.insertedId){
                e.target.reset();
                alert("user added successful..")
            }
            })

           

    }
    return (
        <div>
            <form onSubmit={handleUser} action="">

                <input type="text" name="name" id="" placeholder='Your name' />
                <br />
                <input type="email" name="email" id="" placeholder='Your email' />
                <br /> <br />
                <button type="submit">Add user</button>

            </form>
        </div>
    );
};

export default Users;