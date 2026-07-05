import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';

import { config } from './config';

firebase.initializeApp(config);

export const auth = firebase.auth();

export const fireauth = firebase.auth;

export const firestore = firebase.firestore();

export const firebasestore = firebase.firestore;