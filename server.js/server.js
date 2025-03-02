let http = require('http');
let fs = require('fs');
let path = require('path');
let url = require('url');


let server = http.createServer((req, res) => {
    let parsedUrl = url.parse(req.url, true);
    let filePath = '.' + parsedUrl.pathname;

    
    if (parsedUrl.pathname === '/' && req.method === 'GET') {
        filePath = './public/login.html';
    }
    else if (parsedUrl.pathname === '/login' && req.method === 'GET') {
        filePath = './public/login.html';
    }
    else if (parsedUrl.pathname === '/movie1.html' && req.method === 'GET') {
        filePath = './public/movie1.html';
    }
    else if (parsedUrl.pathname === '/movie2.html' && req.method === 'GET') {
        filePath = './public/movie2.html';
    }
    else if (parsedUrl.pathname === '/movie3.html' && req.method === 'GET') {
        filePath = './public/movie3.html';
    }
    else if (parsedUrl.pathname === '/movie4.html' && req.method === 'GET') {
        filePath = './public/movie4.html';
    }
    else if (parsedUrl.pathname === '/movie5.html' && req.method === 'GET') {
        filePath = './public/movie5.html';
    }
    else if (parsedUrl.pathname === '/booking.html' && req.method === 'GET') {
        filePath = './public/booking_seats.html';
    }
    else if (parsedUrl.pathname === '/home' && req.method === 'GET') {
        filePath = './public/index.html';
    }
    else if (parsedUrl.pathname === '/signup' && req.method === 'GET') {
        filePath = './public/signup.html';
    }    
    else if (filePath === './survey' && req.method === 'GET') {
        filePath = './public/survey.html';
    }
    else if (filePath === './genre' && req.method === 'GET') {
    filePath = './public/Genre.html';
     }
    else if (parsedUrl.pathname === '/coupon' && req.method === 'GET') {
        filePath = './public/coupon.html';
        console.log('Serving coupon');
    } 
    else if (parsedUrl.pathname === '/scratchcard' && req.method === 'GET') {
        filePath = './public/scratchcard.html';
        console.log('Serving scratch card');
    }
    else if (filePath === './membership' && req.method === 'GET') {
        filePath = './public/membership.html';
    }
    else if (filePath === './profilemaker' && req.method === 'GET') {
        filePath = './public/profilemaker.html';
    }
    else if (filePath === './suggestions' && req.method === 'GET') {
        filePath = './public/suggestions.html';
    }
    else if (filePath === './contact' && req.method === 'GET') {
        filePath = './public/contact.html';
    }
    else {
        filePath = './public' + parsedUrl.pathname;
    }
    
    

    let extname = path.extname(filePath);
    let contentType = 'text/html';
    if (extname === '.css') {
        contentType = 'text/css';
    } else if (extname === '.js') {
        contentType = 'application/javascript';
    } else if (extname === '.png') {
        contentType = 'image/png';
    } else if (extname === '.jpg' || extname === '.jpeg') {
        contentType = 'image/jpeg';
    } else if (extname === '.gif') {
        contentType = 'image/gif';
    }

    
    if (filePath === './public/login.html' && parsedUrl.query.uname && parsedUrl.query.upwd) {
        if (parsedUrl.query.uname === 'admin@gmail.com' && parsedUrl.query.upwd === 'admin26') {
            filePath = './public/index.html';
        } else {
            res.writeHead(302, { Location: '/' });
            res.end();
            return;
        }
    }
    
    
    if (filePath === './public/feedback') {
        filePath = './public/feedback.html';
    }
    
    
    if (req.url === '/apply' && req.method === 'GET') {
        fs.readFile('./public/apply.html', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('Error loading Apply page');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
        return;
    }

   
    if (req.method === 'POST' && parsedUrl.pathname === '/submit-feedback') {
        let body = '';
    
        req.on('data', chunk => {
            body += chunk;
        });
    
        req.on('end', () => {
            try {
                const feedback = JSON.parse(body); 
                console.log('Feedback received:', feedback.feedback);
    
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    message: 'Thank you for your feedback!',
                    feedback: feedback.feedback,
                }));
            } catch (err) {
                console.error('Error processing feedback:', err);
    
                
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Failed to process feedback.' }));
            }
        });
        return;
    }
    if (req.method === 'POST' && req.url === '/coupon') {
        let body = '';

       
        req.on('data', chunk => {
            body += chunk;
        });

    
        req.on('end', () => {
        
            const formData = new URLSearchParams(body);
            const couponData = {
                name: formData.get('name'),
                email: formData.get('email'),
                favouritethingaboutwebsite: formData.get('mostLike'),  
            };

            console.log('Coupon form submitted:', couponData);
        });
    }
    if (req.method === 'POST' && parsedUrl.pathname === '/profilemaker') {
    let body = '';

    req.on('data', chunk => {
        body += chunk;
    });

    req.on('end', () => {
        if (body) {
            try {
                const formData = new URLSearchParams(body);
                const name = formData.get('name');
                const email = formData.get('email');

                console.log(`Profile Made: Name: ${name}, Email: ${email}`);  

                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end('Profile created successfully');
            } catch (error) {
                console.error('Error parsing data:', error);  
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error processing the form');
            }
        } else {
            console.error('No body data received');
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            res.end('No data received');
        }
    });

    req.on('error', (err) => {
        console.error('Request error:', err);  
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server error');
    });

    return;
}



    
    if (req.url === '/submit-application' && req.method === 'POST') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });
    
        req.on('end', () => {
            const formData = new URLSearchParams(body);
    
            const applicantDetails = {
                firstName: formData.get('firstname'),
                lastName: formData.get('lastname'),
                email: formData.get('email'),
                gender: formData.get('occupation'),
                areaCode: formData.get('areacode'),
                phone: formData.get('phone'),
                position: formData.get('age'),
                startDate: formData.get('dob'),
                address1: formData.get('address'),
                address2: formData.get('address2'),
                coverLetter: formData.get('message'),
            };
    
            console.log('Received Application:', applicantDetails);
    
           
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
                    <head>
                        <title>Thank You</title>
                        <script type="text/javascript">
                            setTimeout(function() {
                                window.location.href = '/';
                            }, 5000); // Redirect after 5 seconds
                        </script>
                    </head>
                    <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                        <div style="color: #fff; margin-top: 100px;">
                            <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                            <strong style="font-size: 24px;">Thank You! For Applying</strong>
                            <br>
                            <p style="font-size: 18px; color: white;">We will let you know soon about your job.</p>
                        </div>
                    </body>
                </html>
            `);
            
        });
        return;

    }
    if (req.method === 'POST' && parsedUrl.pathname === '/membership-got') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            const formData = new URLSearchParams(body);
            const selectedPlan = formData.get('plan');
    
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
                    <head>
                        <title>Thank You</title>
                        <script type="text/javascript">
                            setTimeout(function() {
                                window.location.href = '/';
                            }, 5000); // Redirect after 5 seconds
                        </script>
                    </head>
                    <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                        <div style="color: #fff; margin-top: 100px;">
                            <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                            <strong style="font-size: 24px;">Thank You! For Purchasing Our Membership Plan</strong>
                            <br>
                            <p style="font-size: 18px; color: white;">Your Selected Plan is ${selectedPlan}</p>
                        </div>
                    </body>
                </html>
            `);
            console.log(`Membership Purchased: ${selectedPlan}`);
        });
        return;    
    }
    if (req.method === 'POST' && parsedUrl.pathname === '/suggestions') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const formData = new URLSearchParams(body);
            const surveyData = {
                name: formData.get('name'),
                email: formData.get('email'),
                age: formData.get('age'),
                suggestion: formData.get('suggestions')
            };

            console.log('Feedback submitted:', surveyData);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
                    <head>
                        <title>Thank You</title>
                        <script type="text/javascript">
                            setTimeout(function() {
                                window.location.href = '/';
                            }, 5000); // Redirect after 5 seconds
                        </script>
                    </head>
                    <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                        <div style="color: #fff; margin-top: 100px;">
                            <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                            <strong style="font-size: 24px;">Thank You! For your Suggestions</strong>
                            <br>
                            <p style="font-size: 18px; color: white;">Your suggestions are valuable to us.</p>
                        </div>
                    </body>
                </html>
            `);
        });
        return;
    }
    
    if (req.method === 'POST' && parsedUrl.pathname === '/submit-survey') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const formData = new URLSearchParams(body);
            const surveyData = {
                name: formData.get('name'),
                email: formData.get('email'),
                age: formData.get('age'),
                gender: formData.get('gender'),
                Liked: formData.get('user-recommend'),
                Discovered: formData.get('mostLike'),

            };

            console.log('Survey submitted:', surveyData);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
                    <head>
                        <title>Thank You</title>
                        <script type="text/javascript">
                            setTimeout(function() {
                                window.location.href = '/';
                            }, 5000); // Redirect after 5 seconds
                        </script>
                    </head>
                    <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                        <div style="color: #fff; margin-top: 100px;">
                            <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                            <strong style="font-size: 24px;">Thank You! For Submitting the Survey</strong>
                            <br>
                            <p style="font-size: 18px; color: white;">Your feedback is valuable to us.</p>
                        </div>
                    </body>
                </html>
            `);
        });
        return;
    }
    if (req.method === 'POST' && parsedUrl.pathname === '/submit-genre') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const formData = new URLSearchParams(body);
            const surveyData = {
                name: formData.get('name'),
                email: formData.get('email'),
                age: formData.get('age'),
                gender: formData.get('gender'),
                Genre: formData.get('mostLike'),

            };

            console.log('Genre Selected:', surveyData);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            const mostLike = formData.get('mostLike');
            res.end(`
                <html>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
                    <head>
                        <title>Thank You</title>
                        <script type="text/javascript">
                            setTimeout(function() {
                                window.location.href = '/';
                            }, 5000); // Redirect after 5 seconds
                        </script>
                    </head>
                    <body style="background-color: #030613; text-align: center; font-family: 'Montserrat', sans-serif;">
                        <div style="color: #fff; margin-top: 100px;">
                            <i class="fas fa-heart" style="font-size: 30px; color: red;"></i>
                            <strong style="font-size: 24px;">Thank You!</strong>
                            <br>
                            <p style="font-size: 18px; color: white;">Your selected Genre is ${mostLike} you will see movies related to this Genre </p>
                        </div>
                    </body>
                </html>
            `);
        });
        return;
    }
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                fs.readFile('./public/404.html', (err, data) => {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end(data, 'utf-8');
                });
            } else {
                res.writeHead(500);
                res.end('Sorry, there was an error: ' + err.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data, 'utf-8');
        }
    });
});

server.listen(8080, () => {
    console.log('Server listening on port 8080');
});
