import * as express from 'express';
import {
  createDonation,
  getDonationStats,
  getDonationsByWallet,
} from '../controllers/donationController';

const router = express.Router();

router.post('/', createDonation);
router.get('/stats', getDonationStats);
router.get('/:walletAddress', getDonationsByWallet);

export default router;