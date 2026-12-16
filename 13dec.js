company> db.employee.updateOne({Name:"shree"},{$set:{idcard:{haspan:true,hasadhar:false}}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.updateOne({Name:"aditya"},{$set:{idcard:{haspan:false,hasadhar:false}}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.find({'idcard.haspan':true})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true }
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false }
  }
]
company> db.employee.find({'idcard.haspan':false})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false }
  }
]
company>

company> db.employee.updateMany({},{$set:{hobbies:["dancing","reading"]}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 5,
  modifiedCount: 5,
  upsertedCount: 0
}
company> db.employee.find({'idcard.haspan':false})
[
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  }
]
company> db.employee.updateOne({Name:"raj"},{$set:{hobbies:["playinggames","singing"]}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.find({'hobbies.singing'})
Uncaught:
SyntaxError: Unexpected token (1:35)

> 1 | db.employee.find({'hobbies.singing'})
    |                                    ^
  2 |

company> db.employee.find({hobbies.'singing'})
Uncaught:
SyntaxError: Unexpected token, expected "," (1:25)

> 1 | db.employee.find({hobbies.'singing'})
    |                          ^
  2 |

company> db.employee.find({hobbies:'singing'})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing' ]
  }
]
company> db.employee.find({hobbies:'singing'}).count()
1
company> db.employee.find({hobbies:'singing'}).max()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing' ]
  }
]
company> db.employee.find({hobbies:'singing'}).unique()
TypeError: db.employee.fi ... ing'}).unique is not a function
company> db.employee.find({hobbies:'reading'}).count()
4
company> db.employee.find({salary}).max()
ReferenceError: salary is not defined
company> db.employee.find({salary:}).max()
Uncaught:
SyntaxError: Unexpected token (1:25)

> 1 | db.employee.find({salary:}).max()
    |                          ^
  2 |

company> db.employee.find({salary:max()})
ReferenceError: max is not defined
company> db.employee.find({salary:{$gte:4000}})

company> db.employee.find({salary:{$gte:400}})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  }
]
company> db.employee.find({salary:{$gt:400}})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  }
]
company> db.employee.find({salary:{$lte:400}})

company> db.employee.find({salary:{$lte:4000}})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  }
]
company> db.employee.find({salary:{$ne:4000}})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true },
    hobbies: [ 'playinggames', 'singing' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000,
    idcard: { haspan: true, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000,
    idcard: { haspan: false, hasadhar: false },
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000,
    hobbies: [ 'dancing', 'reading' ]
  }
]
