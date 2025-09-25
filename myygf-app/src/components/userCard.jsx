import React from 'react';

// Component ย่อยๆ
const Avatar = () => (
    <img 
        src="https://scontent.fbkk3-4.fna.fbcdn.net/v/t39.30808-6/472118240_1550903968883281_1769855245556675248_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHZS3lYEUE5LwpxgKzRMA6gB4VCB_fp83QHhUIH9-nzdB7xdaz1QafshT6U1eHrrWAicSoef_DVHPzdY56QPDpA&_nc_ohc=IU1o1doIHAAQ7kNvwHJVefu&_nc_oc=AdkkIWjgtRLDKESmXEsvx1ZTHmVsXy4vnWJHDHeLqeM2MDvxdGP8wQzD-zgbJyeN9IE&_nc_zt=23&_nc_ht=scontent.fbkk3-4.fna&_nc_gid=vanj_Y9pPsBXN5E6Rruq4g&oh=00_Afaei19Yu-otJAlRi2h0rDO9SNMiOLLpj2LHY7E5KZ9B9Q&oe=68DA8DAE" 
        alt="Perapat"
        style={{
            borderRadius: '50%',
            width: '200px',
            height: '200px',
            border: '2px solid #667eea'
        }}
        
    />
    
    
);
const Avatar2 = () => (
    
    <img 
    
        src="https://scontent.fbkk3-4.fna.fbcdn.net/v/t39.30808-6/473699330_1518273722188901_6320207038345543252_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEOI6cSbi_vch0Q09xyFaHreTAmopkBjkt5MCaimQGOS_HjEE0yGAR_ACxCVWWFcQ7-iiwc80YGnMCS0qot1A3B&_nc_ohc=XsDMAE8WpwsQ7kNvwFrlv8I&_nc_oc=AdlSDMpoIqYiJujTOgYdl2lnB4wv5tajj0wtR2BMudwYe4QP3MgMh1lJ1oOyzoR3CDM&_nc_zt=23&_nc_ht=scontent.fbkk3-4.fna&_nc_gid=wxfZ_J2amp-kwtn5ifakMQ&oh=00_Afbrr3cZ1owmDKuZytATAceXdUIlaPdJNalugIq4Q04C4A&oe=68DA7FC1" 
        alt="Perapat"
        style={{
            borderRadius: '50%',
            width: '200px',
            height: '200px',
            border: '2px solid #667eea'
        }}
    />
);

const UserName = () => (
    <h3 style={{ color: '#667eea', margin: '10px 0' }}>
        ❤️❤️❤️❤️
    </h3>
);





// Component หลักที่ประกอบจาก components ย่อย
const UserCard = () => {
    return (
        <div style={{
            border: '1px solid #6C6E72',
            padding: '20px',
            borderRadius: '12px',
            textAlign: 'center',
            backgroundColor: '#ddebffff',
            maxWidth: '520px',
            margin: '20px auto'
        }}>
            <Avatar /> <Avatar2/>
           
            <UserName />
           
        </div>
    );
};

export default UserCard;