test> use company
switched to db company
company> db.employee.updateOne({Name:"aditya"},{$set:{DOJ:new Date("2025-11-20")}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing', 'basketball' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [
      'dancing',    'reading',
      'chess',      'chess',
      'basketball', 'photo',
      'play',       'photo',
      'play'
    ],
    Hobbies: [ 'chess', 'Basketball', 'chess' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2025-11-20T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ]
  }
]
company> db.employee.updateMany({},{$set:{DOJ:new Date()}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 5,
  modifiedCount: 5,
  upsertedCount: 0
}
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [
      'dancing',    'reading',
      'chess',      'chess',
      'basketball', 'photo',
      'play',       'photo',
      'play'
    ],
    Hobbies: [ 'chess', 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [
      'dancing',    'reading',
      'chess',      'chess',
      'basketball', 'photo',
      'play',       'photo',
      'play'
    ],
    Hobbies: [ 'chess', 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.updateOne({Name:"shree"},{$set:{DOJ:new Date("2025-12-15")}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.updateOne({Name:"ramya"},{$set:{DOJ:new Date("2025-12-15")}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
company> db.employee.updateOne({Name:"rohan"},{$set:{DOJ:new Date("2024-12-15")}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [
      'dancing',    'reading',
      'chess',      'chess',
      'basketball', 'photo',
      'play',       'photo',
      'play'
    ],
    Hobbies: [ 'chess', 'Basketball', 'chess' ],
    DOJ: ISODate('2025-12-15T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2024-12-15T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.updateOne({$gt:new Date("2025-12-11")})
MongoInvalidArgumentError: Update document requires atomic operators
company> db.employee.updateOne(DOJ:{$gt:new Date("2025-12-11")})
Uncaught:
SyntaxError: Unexpected token, expected "," (1:25)

> 1 | db.employee.updateOne(DOJ:{$gt:new Date("2025-12-11")})
    |                          ^
  2 |

company> db.employee.updateOne({DOJ:{$gt:new Date("2025-12-11")}})
MongoInvalidArgumentError: Update document requires atomic operators
company> db.employee.find(DOJ:{$gt:new Date("2025-12-11")})
Uncaught:
SyntaxError: Unexpected token, expected "," (1:20)

> 1 | db.employee.find(DOJ:{$gt:new Date("2025-12-11")})
    |                     ^
  2 |

company> db.employee.find({DOJ:{$gt:new Date("2025-12-11")}})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [
      'dancing',    'reading',
      'chess',      'chess',
      'basketball', 'photo',
      'play',       'photo',
      'play'
    ],
    Hobbies: [ 'chess', 'Basketball', 'chess' ],
    DOJ: ISODate('2025-12-15T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:1,age:1,salary:1,_id:1})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Name: 'aditya',
    salary: 2000
  }
]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:1,age:1,salary:1,_id:0})
[ { Name: 'aditya', salary: 2000 } ]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:0,age:0,salary:1,_id:0})
MongoServerError[Location31253]: Cannot do inclusion on field salary in exclusion projection
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:0,age:0,salary:0,_id:0})
[
  {
    Id: 103,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:0,age:0,salary:1,_id:0})
MongoServerError[Location31253]: Cannot do inclusion on field salary in exclusion projection
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:1,age:1,salary:1,_id:1})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Name: 'aditya',
    salary: 2000
  }
]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:1,age:1,salary:1,_id:2})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Name: 'aditya',
    salary: 2000
  }
]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:2,age:2,salary:2,_id:2})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Name: 'aditya',
    salary: 2000
  }
]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:2,age:2,salary:1,_id:0})
[ { Name: 'aditya', salary: 2000 } ]
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:0,age:2,salary:1,_id:0})
MongoServerError[Location31253]: Cannot do inclusion on field age in exclusion projection
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:1,age:0,salary:1,_id:0})
MongoServerError[Location31254]: Cannot do exclusion on field age in inclusion projection
company> db.employee.find({_id:ObjectId('6b1b8b2919444847db0bed00')},{Name:0,age:0,salary:0,_id:0})
[
  {
    Id: 103,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.find({},{Name:1,age:0,salary:1,_id:0})
MongoServerError[Location31254]: Cannot do exclusion on field age in inclusion projection
company> db.employee.find{},{Name:1,age:0,salary:1})
Uncaught:
SyntaxError: Missing semicolon. (1:16)

> 1 | db.employee.find{},{Name:1,age:0,salary:1})
    |                 ^
  2 |

company> db.employee.deleteOne({Name:"ramya"})
{ acknowledged: true, deletedCount: 0 }
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [
      'dancing',    'reading',
      'chess',      'chess',
      'basketball', 'photo',
      'play',       'photo',
      'play'
    ],
    Hobbies: [ 'chess', 'Basketball', 'chess' ],
    DOJ: ISODate('2025-12-15T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2024-12-15T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.deleteOne({Name:"ramya"})
{ acknowledged: true, deletedCount: 0 }
company> db.employee.deleteOne({Name:"shree"})
{ acknowledged: true, deletedCount: 1 }
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2024-12-15T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.deleteMany({age:25})
{ acknowledged: true, deletedCount: 0 }
company> db.employee.deleteMany({age:22})
{ acknowledged: true, deletedCount: 1 }
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2024-12-15T00:00:00.000Z')
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading', 'basketball' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company>company> db.employee.find({Name:{$regex:/^S/}})

company> db.employee.find({Name:{$regex:/^a/}})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.find({Name:{$regex:/a$/}})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading', 'basketball', 'photo', 'play' ],
    Hobbies: [ 'Basketball', 'chess' ],
    DOJ: ISODate('2026-12-16T04:17:44.857Z')
  }
]
company> db.employee.find
