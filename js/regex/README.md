# JavaScript 正则表达式单元测试

这个项目提供了一个完整的 JavaScript 正则表达式单元测试框架，可以帮你验证正则表达式的正确性。

## 使用方法

### 运行测试
```bash
node regex_test.js
```

### 添加新的正则表达式测试

1. 在 `tests` 数组中添加新的测试对象：

```javascript
{
    name: '测试名称',
    pattern: /你的正则表达式/,
    testCases: [
        { input: '测试输入1', expected: true, description: '测试描述1' },
        { input: '测试输入2', expected: false, description: '测试描述2' }
    ]
}
```

2. 运行测试查看结果

## 测试框架说明

- **testRegex()**: 核心测试函数，接受正则表达式和测试用例数组
- **每个测试用例包含**:
  - `input`: 测试输入字符串
  - `expected`: 期望结果（true/false）
  - `description`: 测试描述

## 已包含的测试用例

1. **邮箱验证**: 标准邮箱格式验证
2. **手机号码验证**: 中国手机号码格式验证
3. **身份证号码验证**: 中国身份证号码格式验证
4. **密码强度验证**: 至少8位，包含大小写字母和数字
5. **IPv4地址验证**: 标准IP地址格式验证
6. **URL验证**: HTTP/HTTPS URL格式验证

## 自定义测试示例

```javascript
// 添加新的正则表达式测试
{
    name: '自定义测试',
    pattern: /^\d{3}-\d{2}-\d{4}$/, // 示例：SSN格式
    testCases: [
        { input: '123-45-6789', expected: true, description: '有效SSN' },
        { input: '123-45-678', expected: false, description: '位数不足' },
        { input: 'abc-def-ghij', expected: false, description: '包含字母' }
    ]
}
```

## 注意事项

- 正则表达式使用 `/regex/` 格式
- 测试用例应包含正常情况和边界情况
- 可以根据需要修改现有的测试用例