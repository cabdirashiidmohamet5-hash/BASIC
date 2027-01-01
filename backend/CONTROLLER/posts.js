
// const users=[
//     {id:1,name:"rahiim"},
//     {id:2,name:"rashiid"},
// ];

// const posts = [
//     { id: 1, name: "post-1" },
//     { id: 2, name: "post-2" }
// ];

// exports.getPosts = (req, res) => {
//     res.json(posts);
// };

// exports.getUserInfo=(req,res)=>{
//    const user=users.find(u=>u.id==req.params.id);
//    if(!user) return res.status(404).send('does not match')
//     res.json(user)
// }

// const users = [
//     { id: 1, name: "rahiim" },
//     { id: 2, name: "rashiid" },
// ];

// exports.getUserInfo = (req, res) => {
//     const user = users.find(u => u.id == req.params.id);

//     if (!user) {
//         return res.status(404).send('User not found');
//     }

//     res.json(user);
// };


const users = [
    { id: 1, name: "rahiim" },
    { id: 2, name: "rashiid" },
];

const posts = [
    { id: 1, name: "post-1" },
    { id: 2, name: "post-2" },
    { id: 3, name: "post-3" }
];

export const getPosts = (req, res) => {
    res.json(posts);
};

export const getUserInfo = (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).send('User not found');
    }

    res.json(user);
};

