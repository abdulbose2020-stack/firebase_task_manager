
const {
    initializeTestEnvironment,
    assertFails,
    assertSucceeds,
} = require('@firebase/rules-unit-testing');

const {
    doc,
    getDoc,
    updateDoc,
    deleteDoc,
    setDoc,
} = require('firebase/firestore');

const fs = require('node:fs');

async function runTest() {
    const testEnv = await initializeTestEnvironment({
        projectId: 'flutter-firebase-task-ma-dbd31',
        firestore: {
            host: '127.0.0.1',
            port: 8080,
            rules: fs.readFileSync('firestore.rules', 'utf8'),
        },
    });

    try {
        const guestB = testEnv.authenticatedContext(
            'ng6Vay7mpZ3rtzjDqcrSljcDSEhY'
        );

        // Create test data without applying Firestore security rules.
        await testEnv.withSecurityRulesDisabled(async (context) => {
            await setDoc(
                doc(context.firestore(), 'tasks/A1yiDITSuRAb94Cmh5aU'),
                {
                    ownerId: 'EeMwymplGnO2Ds80h1riORuopil7',
                    title: 'Test task',
                    completed: false,
                    priority: 2,
                }
            );
        });
        const guestBDb = guestB.firestore();

        const guestA = testEnv.authenticatedContext(
            'EeMwymplGnO2Ds80h1riORuopil7'
        );
        const guestADb = guestA.firestore();

        const anonymousDb = testEnv.unauthenticatedContext().firestore();

        // Test 1: Guest A can read their own task.
        await assertSucceeds(
            getDoc(doc(guestADb, 'tasks/A1yiDITSuRAb94Cmh5aU'))
        );
        console.log('PASS: Guest A can read their own task.');

        // Test 2: Guest B cannot read Guest A's task.
        await assertFails(
            getDoc(doc(guestBDb, 'tasks/A1yiDITSuRAb94Cmh5aU'))
        );
        console.log('PASS: Guest B cannot read Guest A task.');

        // Test 3: Guest B cannot update Guest A's task.
        await assertFails(
            updateDoc(doc(guestBDb, 'tasks/A1yiDITSuRAb94Cmh5aU'), {
                title: 'Hacked by Guest B',
            })
        );
        console.log('PASS: Guest B cannot update Guest A task.');

        // Test 4: Guest B cannot delete Guest A's task.
        await assertFails(
            deleteDoc(doc(guestBDb, 'tasks/A1yiDITSuRAb94Cmh5aU'))
        );
        console.log('PASS: Guest B cannot delete Guest A task.');

        // Test 5: Guest B cannot create a task under Guest A's ownership.
        await assertFails(
            setDoc(doc(guestBDb, 'tasks/fakeTask'), {
                ownerId: 'EeMwymplGnO2Ds80h1riORuopil7',
                title: 'Pretending to be Guest A',
                completed: false,
                priority: 2,
            })
        );
        console.log(
            'PASS: Guest B cannot create a task under Guest A ownership.'
        );

        // Test 6: Unauthenticated users cannot read tasks.
        await assertFails(
            getDoc(doc(anonymousDb, 'tasks/A1yiDITSuRAb94Cmh5aU'))
        );
        console.log('PASS: Unauthenticated users cannot read tasks.');

        // Test 7: Guest A can create a task under their own ownership.
        await assertSucceeds(
            setDoc(doc(guestADb, 'tasks/guestATask'), {
                ownerId: 'EeMwymplGnO2Ds80h1riORuopil7',
                title: 'Created by Guest A',
                completed: false,
                priority: 1,
            })
        );
        console.log('PASS: Users can create tasks under their own ownership.');

        // Test 8: Guest A can update their own task without changing ownership.
        await assertSucceeds(
            updateDoc(doc(guestADb, 'tasks/A1yiDITSuRAb94Cmh5aU'), {
                title: 'Updated by owner',
            })
        );
        console.log('PASS: Owners can update their own tasks.');

        // Test 9: Guest A cannot transfer task ownership to Guest B.
        await assertFails(
            updateDoc(doc(guestADb, 'tasks/A1yiDITSuRAb94Cmh5aU'), {
                ownerId: 'ng6Vay7mpZ3rtzjDqcrSljcDSEhY',
            })
        );
        console.log('PASS: Task ownership cannot be transferred by update.');

        // Test 10: Guest A can delete their own task.
        await assertSucceeds(
            deleteDoc(doc(guestADb, 'tasks/A1yiDITSuRAb94Cmh5aU'))
        );
        console.log('PASS: Owners can delete their own tasks.');

        // Test 11: Unauthenticated users cannot create tasks.
        await assertFails(
            setDoc(doc(anonymousDb, 'tasks/anonymousTask'), {
                ownerId: 'EeMwymplGnO2Ds80h1riORuopil7',
                title: 'Anonymous task',
                completed: false,
                priority: 1,
            })
        );
        console.log('PASS: Unauthenticated users cannot create tasks.');

        // Test 12: Unauthenticated users cannot update tasks.
        await assertFails(
            updateDoc(doc(anonymousDb, 'tasks/A1yiDITSuRAb94Cmh5aU'), {
                title: 'Anonymous update',
            })
        );
        console.log('PASS: Unauthenticated users cannot update tasks.');

        // Test 13: Unauthenticated users cannot delete tasks.
        await assertFails(
            deleteDoc(doc(anonymousDb, 'tasks/A1yiDITSuRAb94Cmh5aU'))
        );
        console.log('PASS: Unauthenticated users cannot delete tasks.');

        // Test 14: Users can create and read their own profile document.
        await assertSucceeds(
            setDoc(doc(guestADb, 'users/EeMwymplGnO2Ds80h1riORuopil7'), {
                displayName: 'Guest A',
            })
        );
        await assertSucceeds(
            getDoc(doc(guestADb, 'users/EeMwymplGnO2Ds80h1riORuopil7'))
        );
        console.log('PASS: Users can create and read their own profile.');

        // Test 15: Users cannot read another user's profile document.
        await assertFails(
            getDoc(doc(guestBDb, 'users/EeMwymplGnO2Ds80h1riORuopil7'))
        );
        console.log('PASS: Users cannot read another user profile.');

        // Test 16: Users cannot write another user's profile document.
        await assertFails(
            setDoc(doc(guestBDb, 'users/EeMwymplGnO2Ds80h1riORuopil7'), {
                displayName: 'Impersonated profile',
            })
        );
        console.log('PASS: Users cannot write another user profile.');

    } finally {
        await testEnv.cleanup();
    }
}

runTest().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
