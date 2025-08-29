const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const USER_DETAILS = {
    user_id: "john_doe_17091999",
    email: "john@xyz.com",
    roll_number: "ABCD123"
};

function isAlpha(char) {
    return /^[a-zA-Z]$/.test(char);
}

function isNumeric(char) {
    return /^[0-9]$/.test(char);
}

function isSpecial(char) {
    return !isAlpha(char) && !isNumeric(char);
}

function processAlphabetsForConcat(alphabets) {
    let allChars = [];
    alphabets.forEach(item => {
        for (let char of item) {
            if (isAlpha(char)) {
                allChars.push(char.toLowerCase());
            }
        }
    });
    
    allChars.reverse();
    
    let result = '';
    for (let i = 0; i < allChars.length; i++) {
        if (i % 2 === 0) {
            result += allChars[i].toUpperCase();
        } else {
            result += allChars[i].toLowerCase();
        }
    }
    
    return result;
}

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input: 'data' must be an array"
            });
        }

        let oddNumbers = [];
        let evenNumbers = [];
        let alphabets = [];
        let specialCharacters = [];
        let numberSum = 0;

        data.forEach(item => {
            const str = String(item);
            
            if (isNumeric(str) || (str.length > 1 && /^[0-9]+$/.test(str))) {
                const num = parseInt(str);
                numberSum += num;
                
                if (num % 2 === 0) {
                    evenNumbers.push(str);
                } else {
                    oddNumbers.push(str);
                }
            }
            else if (str.length === 1 && isAlpha(str)) {
                alphabets.push(str.toUpperCase());
            }
            else if (str.length > 1 && /^[a-zA-Z]+$/.test(str)) {
                alphabets.push(str.toUpperCase());
            }
            else {
                if (str.length === 1 && isSpecial(str)) {
                    specialCharacters.push(str);
                }
            }
        });

        const concatString = processAlphabetsForConcat(alphabets);

        const response = {
            is_success: true,
            user_id: USER_DETAILS.user_id,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: numberSum.toString(),
            concat_string: concatString
        };

        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: "API is running",
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
