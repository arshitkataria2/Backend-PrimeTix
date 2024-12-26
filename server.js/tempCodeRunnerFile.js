    if (req.method === 'POST' && parsedUrl.pathname === '/profilemaker') {
        let body = '';
    
        req.on('data', chunk => {
            body += chunk;
        });
    
        req.on('end', () => {
            if (body) {
                console.log('Raw Body:', body);  // Log the raw data
    
                try {
                    const formData = new URLSearchParams(body);
                    const name = formData.get('name');
                    const email = formData.get('email');
    
                    console.log(`Name: ${name}, Email: ${email}`);  // Check if data is parsed correctly
    
                    res.writeHead(200, { 'Content-Type': 'text/plain' });
                    res.end('Profile created successfully');
                } catch (error) {
                    console.error('Error parsing data:', error);  // Log any error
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
            console.error('Request error:', err);  // Log any request error
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Server error');
        });
    
        return;
    }