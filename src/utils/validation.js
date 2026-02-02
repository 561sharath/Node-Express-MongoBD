import validator from 'validator';

const validSignUpData = (data) => {
    const {email, firstName, lastName, password} = data

    if(!email || !firstName || !lastName || !password) {
        throw new Error("All fields are required.")
    }
    if(!validator.isEmail(email)) {
       throw new Error("Invalid email format.")
    }
    if(!validator.isStrongPassword(password, { minLength: 6 })) {
        throw new Error("Password is not strong enough.")
    }
    if(firstName.length < 2 || lastName.length < 2) {
        throw new Error("First name and last name must be at least 2 characters long.")
    }

}

export default validSignUpData;