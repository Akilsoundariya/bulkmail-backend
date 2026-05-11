const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");

const app = express();
app.use(cors({
  origin: "*"
}));
app.use(express.json());
mongoose.connect(
"mongodb://akilsoundariyaselvaraj_db_user:nAmCVKvz6lw2Ay7Z@ac-2ehxz5a-shard-00-00.tfxmllr.mongodb.net:27017,ac-2ehxz5a-shard-00-01.tfxmllr.mongodb.net:27017,ac-2ehxz5a-shard-00-02.tfxmllr.mongodb.net:27017/passkey?ssl=true&replicaSet=atlas-rgvxit-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0"
)

.then(function(){

    console.log("Connected to MongoDB Atlas")

})

.catch(function(error){

    console.log(error)

})
const credentialSchema = new mongoose.Schema({

    user: String,

    pass: String

});
const credential = mongoose.model(
    "bulkmail",
    credentialSchema,
    "bulkmail"
);

app.post("/sendemail", function (req, res) {

    var msg = req.body.msg;

    var emailList = req.body.emailList;

    credential.find().then(function (data) {

        console.log(data);

        const transporter = nodemailer.createTransport({

            service: "gmail",

            auth: {

                user: data[0].user,

                pass: data[0].pass

            }

        });

        new Promise(async function (resolve, reject) {

            try {

                for (var i = 0; i < emailList.length; i++) {

                    console.log(emailList[i]);

                    await transporter.sendMail({

                        from: data[0].user,

                        to: emailList[i],

                        subject: "A message from Bulk Mail App",

                        text: msg

                    });

                    console.log("Email sent to : " + emailList[i]);

                }

                resolve("Success");

            }

            catch (error) {

                console.log(error);

                reject("Failed");

            }

        })

        .then(function () {

            res.send("Success");

        })

        .catch(function (error) {

            console.log(error);

            res.send("Failed");

        });

    });

});

app.listen(5000, function () {

    console.log("Server Started.....");

});
