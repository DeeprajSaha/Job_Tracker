import mongose from 'mongoose'

const userSchema = new mongose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 30
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    refreshTokenDB: {
        type: String,
        default: null
    }
}, { timestamps: true })

const userModel = mongose.model("User", userSchema)

export default userModel