import { Request, Response } from 'express';
import Donation from '../models/Donation';

/**
 * Create a new donation entry
 */
export const createDonation = async (req: Request, res: Response) => {
  try {
    const { walletAddress, amount, treeType, txhash, message } = req.body;

    // Basic validation
    if (!walletAddress || typeof amount !== 'number') {
      return res.status(400).json({ error: 'walletAddress and amount are required' });
    }

    const donation = new Donation({
      walletAddress,
      amount,
      treeType,
      txhash,
      message,
      planted: false, // NFT tree not yet generated
    });

    const savedDonation = await donation.save();
    res.status(201).json(savedDonation);
  } catch (error: any) {
    console.error('Error creating donation:', error);
    res.status(500).json({ error: 'Failed to create donation' });
  }
};

/**
 * Get total donation stats: count and sum
 */
export const getDonationStats = async (_req: Request, res: Response) => {
  try {
    const stats = await Donation.aggregate([
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$amount' },
          totalCount: { $sum: 1 },
        },
      },
    ]);

    const result = stats[0] || { totalAmount: 0, totalCount: 0 };
    res.status(200).json(result);
  } catch (error: any) {
    console.error('Error fetching donation stats:', error);
    res.status(500).json({ error: 'Failed to fetch donation stats' });
  }
};

/**
 * Get all donations by wallet address
 */
export const getDonationsByWallet = async (req: Request, res: Response) => {
  try {
    const { walletAddress } = req.params;

    if (!walletAddress) {
      return res.status(400).json({ error: 'walletAddress is required' });
    }

    const donations = await Donation.find({ walletAddress }).sort({ timestamp: -1 });
    res.status(200).json(donations);
  } catch (error: any) {
    console.error('Error fetching donations:', error);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
};