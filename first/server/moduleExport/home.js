let showHome = resp=>{

 resp.setHeader("Content-Type" , "text/html");
         
          resp.write(`
            <html>
                <head>
                    <title>First Page</title>
                </head>
                <body>
                    <h1><i><u>Node.js Learning</u></i></h1>

                    <h2>Form</h2>

                    <form action="/submit" method="POST">
                        <label>Name:</label>
                        <input type="text" name="name" required>
                        <br><br>

                        <label>Email:</label>
                        <input type="email" name="email" required>
                        <br><br>

                        <button type="submit">Submit</button>
                    </form>
                </body>
            </html>
        `);

        return resp.end();


};

module.exports = showHome;