export function profile(name,role){name=name.trim();if(name.length<2)throw Error('Enter at least two characters.');if(!['student','mentor'].includes(role))throw Error('Choose a role.');return {name,role}}
export function destination(role){return role==='mentor'?'Mentor dashboard':'Student dashboard'}
