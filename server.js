const express = require('express');
const app = express();

app.use(express.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
});

const USER_INFO = {
    full_name: "ankita_jha",
    birth_date: "10122002",
    email: "ankitajha389@gmail.com",
    roll_number: "22BCB0242"
};

function isNumber(char) {
    return !isNaN(char) && !isNaN(parseFloat(char));
}

function isAlphabet(char) {
    return /^[a-zA-Z]$/.test(char);
}

function createAlternatingCapsString(alphabets) {
    let allChars = [];

    alphabets.forEach(item => {
        for (let char of item) {
            if (isAlphabet(char)) {
                allChars.push(char.toLowerCase());
            }
        }
    });

    allChars.reverse();

    let result = "";
    for (let i = 0; i < allChars.length; i++) {
        if (i % 2 === 0) {
            result += allChars[i].toUpperCase();  // Start with uppercase
        } else {
            result += allChars[i].toLowerCase();  // Then lowercase
        }
    }

    return result;
}

// Main POST route
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' should be an array."
            });
        }

        let oddNumbers = [];
        let evenNumbers = [];
        let alphabets = [];
        let specialCharacters = [];
        let numberSum = 0;

        data.forEach(item => {
            const str = String(item);

            if (isNumber(str)) {
                const num = parseInt(str);
                if (num % 2 === 0) {
                    evenNumbers.push(str);
                } else {
                    oddNumbers.push(str);
                }
                numberSum += num;
            }
            else if (str.split('').every(char => isAlphabet(char))) {
                alphabets.push(str.toUpperCase());
            }
            else {
                specialCharacters.push(str);
            }
        });

        const concatString = createAlternatingCapsString(alphabets);

        const response = {
            is_success: true,
            user_id: `${USER_INFO.full_name}_${USER_INFO.birth_date}`,
            email: USER_INFO.email,
            roll_number: USER_INFO.roll_number,
            even_numbers: evenNumbers,
            odd_numbers: oddNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: String(numberSum),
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

app.get('/', (req, res) => {
    res.json({
        message: "BFHL API is running",
        endpoints: {
            POST: "/bfhl",
            GET: "/bfhl"
        }
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;