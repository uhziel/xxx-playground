// 正则表达式单元测试
const assert = require('assert');

// 测试函数
function testRegex(pattern, testCases) {
    console.log(`\n测试正则表达式: ${pattern}`);
    console.log('='.repeat(50));
    
    let passed = 0;
    let failed = 0;
    
    testCases.forEach((testCase, index) => {
        const { input, expected, description } = testCase;
        const result = pattern.test(input);
        const passedTest = result === expected;
        
        console.log(`测试 ${index + 1}: ${description}`);
        console.log(`  输入: "${input}"`);
        console.log(`  期望: ${expected ? '匹配' : '不匹配'}`);
        console.log(`  实际: ${result ? '匹配' : '不匹配'}`);
        console.log(`  结果: ${passedTest ? '✓ 通过' : '✗ 失败'}`);
        
        if (passedTest) {
            passed++;
        } else {
            failed++;
        }
        console.log('');
    });
    
    console.log(`总结: ${passed} 通过, ${failed} 失败`);
    return { passed, failed };
}

// 测试用例
const tests = [
    // 1. 邮箱验证
    {
        name: '邮箱验证',
        pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        testCases: [
            { input: 'test@example.com', expected: true, description: '标准邮箱' },
            { input: 'user.name@domain.co.uk', expected: true, description: '带点邮箱' },
            { input: 'invalid-email', expected: false, description: '缺少@符号' },
            { input: '@domain.com', expected: false, description: '缺少用户名' },
            { input: 'test@', expected: false, description: '缺少域名' }
        ]
    },
    
    // 2. 手机号码验证（中国）
    {
        name: '手机号码验证',
        pattern: /^1[3-9]\d{9}$/,
        testCases: [
            { input: '13812345678', expected: true, description: '有效手机号' },
            { input: '15987654321', expected: true, description: '有效手机号' },
            { input: '12345678901', expected: false, description: '无效开头' },
            { input: '1381234567', expected: false, description: '位数不足' },
            { input: '138123456789', expected: false, description: '位数过多' }
        ]
    },
    
    // 3. 身份证号码验证（简单版）
    {
        name: '身份证号码验证',
        pattern: /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/,
        testCases: [
            { input: '11010519900307234X', expected: true, description: '有效身份证号' },
            { input: '11010519900307234x', expected: true, description: '小写x' },
            { input: '11010519900230234X', expected: true, description: '格式正确（日期验证较复杂）' },
            { input: '01010519900307234X', expected: false, description: '以0开头' },
            { input: '11010519900307234', expected: false, description: '位数不足' }
        ]
    },
    
    // 4. 密码强度验证（至少8位，包含大小写字母和数字）
    {
        name: '密码强度验证',
        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
        testCases: [
            { input: 'Password123', expected: true, description: '符合要求' },
            { input: 'weak', expected: false, description: '太短' },
            { input: 'password123', expected: false, description: '缺少大写字母' },
            { input: 'PASSWORD123', expected: false, description: '缺少小写字母' },
            { input: 'Password', expected: false, description: '缺少数字' }
        ]
    },
    
    // 5. IPv4地址验证
    {
        name: 'IPv4地址验证',
        pattern: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
        testCases: [
            { input: '192.168.1.1', expected: true, description: '有效IP地址' },
            { input: '255.255.255.255', expected: true, description: '最大值IP' },
            { input: '256.1.1.1', expected: false, description: '数值过大' },
            { input: '192.168.1', expected: false, description: '位数不足' },
            { input: '192.168.1.1.1', expected: false, description: '位数过多' }
        ]
    },
    
    // 6. URL验证
    {
        name: 'URL验证',
        pattern: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
        testCases: [
            { input: 'https://www.example.com', expected: true, description: '标准HTTPS URL' },
            { input: 'http://example.com/path', expected: true, description: 'HTTP URL' },
            { input: 'ftp://example.com', expected: false, description: '不支持FTP' },
            { input: 'not-a-url', expected: false, description: '无效URL' },
            { input: 'https://', expected: false, description: '缺少域名' }
        ]
    },

    // 7. joplin link
    {
        name: 'URL验证',
        pattern: /(?<!!)\[([^\]]+)\]\(:\/[0-9a-zA-Z]{32}\)/,
        testCases: [
            { input: '[bash](:/4351df7f93bd42d5b458f3dea55dfddd)', expected: true, description: '正常 joplin link' },
            { input: '- [bash](:/4351df7f93bd42d5b458f3dea55dfddd)', expected: true, description: '有其他字符的 joplin link' },
            { input: '![img](:/4351df7f93bd42d5b458f3dea55dfddd)', expected: false, description: '带引用的' },
        ]
    },
];

// 运行所有测试
console.log('开始正则表达式单元测试');
console.log('='.repeat(50));

let totalPassed = 0;
let totalFailed = 0;

tests.forEach(test => {
    const { passed, failed } = testRegex(test.pattern, test.testCases);
    totalPassed += passed;
    totalFailed += failed;
});

console.log('\n' + '=' * 50);
console.log(`所有测试完成: ${totalPassed} 通过, ${totalFailed} 失败`);

if (totalFailed === 0) {
    console.log('🎉 所有测试通过！');
    process.exit(0);
} else {
    console.log('❌ 部分测试失败！');
    process.exit(1);
}
