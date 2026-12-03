async function testDocuments() {
    if (!('indexedDatabase' in window)) {
        console.log("This browser doesn't support IndexedDatabase.");
        return;
    } else {

        let createObject = await Coindex.createeddb.process({
            execute: 'object.create',
            database: ['testDatabase', 'testDatabase1', 'testDatabase2'],
            array: ['testArray', 'testArray1', 'testArray2'],
            object: {
                organizationId: '5ff747727005da1c272740ab',
                'books.action.title': 'matr',
                sports: { basketball: { teams: ['bulls'] } }
            }

        })
        console.log('createObject', createObject)
        let _id = createObject.object[0]._id

        let readObject = await Coindex.createeddb.process({
            execute: 'object.read',
            database: ['testDatabase', 'testDatabase1', 'testDatabase2'],
            array: ['testArray', 'testArray1', 'testArray2'],
            object: {
                _id,
            }

        })
        console.log('readObject', readObject)

        let updateObject = await Coindex.createeddb.process({
            execute: 'object.update',
            database: ['testDatabase', 'testDatabase1', 'testDatabase2'],
            array: ['testArray', 'testArray1', 'testArray2'],
            object: {
                _id,
                'books.action.title': 'matr',
                sports: { basketball: { teams: ['lakers'] } }
            }

        })
        console.log('updateObject', updateObject)


        let deleteObject = await Coindex.createeddb.process({
            execute: 'object.delete',
            database: ['testDatabase', 'testDatabase1', 'testDatabase2'],
            array: ['testArray', 'testArray1', 'testArray2'],
            // object: {
            //     _id
            // }
            filter: {
                query: [
                    { key: 'organizationId', value: "5ff747727005da1c272740ab" }
                ]
            }


        })
        console.log('deleteObject', deleteObject)

        // let deleteDatabase = await Coindex.createeddb.deleteDatabase({
        //     database: ['testDatabase', 'testDatabase1', 'testDatabase2'],
        // })
        // console.log('deleteDatabase', deleteDatabase)
    }
}