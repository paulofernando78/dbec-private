// Times are absolute seconds in the exact YouTube video used by the exercise.
// A line must start before its first sung word and end AFTER its final sung word,
// even when the Beginner blank is answered early. Check every transition by
// listening to the video; do not estimate intervals from line count.
// Recheck every line when its video URL changes.
export const songChoiceTimings: Record<
  string,
  {
    captionVideoId: string;
    practiceVideoUrl?: string;
    fadeOutSeconds?: number;
    choiceEndLineIndex?: number;
    lines: [number, number, number][];
    // Absolute video times for each word in a line, keyed by its line index.
    wordStartSeconds?: Record<number, number[]>;
  }
> = {
  "alice-in-chains/man-in-the-box": {
    captionVideoId: "TAqZb52sgpU",
    lines: [
      [0, 29.5, 45], // I’m the man in the box, buried in my pit
      [1, 47, 64.9], // Won't you come and save me, save me?
      [2, 64.9, 74.9], // Feed my eyes, can you sew them shut?
      [3, 74.4, 83.45], // Jesus Christ, deny your maker
      [4, 82.9, 92.1], // He who tries, will be wasted
      [5, 91.5, 101], // Oh, feed my eyes, now you’ve sewn them shut
      [6, 108.9, 124.8], // I’m the dog who gets beat, shove my nose in spit
      [7, 126.9, 143.9], // Won't you come and save me, save me?
      [8, 144.5, 154], // Feed my eyes, can you sew them shut?
      [9, 153.6, 162.5], // Jesus Christ, deny your maker
      [10, 161.9, 171], // He who tries, will be wasted
      [11, 170.8, 180.5], // Oh, feed my eyes, now you’ve sewn them shut
      [12, 213.9, 223.8], // Feed my eyes, can you sew them shut?
      [13, 223.2, 232.1], // Jesus Christ, deny your maker
      [14, 232.1, 240.55], // He who tries, will be wasted
      [15, 239.8, 250], // Oh, feed my eyes, now you’ve sewn them shut
    ],
  },
  "bon-jovi/livin-on-a-prayer": {
    captionVideoId: "lDK9QqIzhwk",
    fadeOutSeconds: 1.2,
    choiceEndLineIndex: 33,
    lines: [
      [0, 38.6, 44.5], // Once upon a time, not so long ago
      [1, 45.72, 52.3], // Tommy used to work on the docks; union’s been on strike
      [2, 52.2, 60.2], // He’s down on his luck, it’s tough, so tough
      [3, 62.1, 68.1], // Gina works the diner all day, working for her man
      [4, 68.1, 76.8], // She brings home her pay for love, mmm, for love
      [5, 76.8, 82], // She says, “We’ve gotta hold on to what we’ve got
      [6, 82, 85.75], // It doesn’t make a difference if we make it or not
      [7, 85.7, 91.75], // We’ve got each other and that’s a lot for love
      [8, 91, 93.6], // We’ll give it a shot”
      [9, 93.6, 97.8], // Whoa, we’re halfway there
      [10, 97.8, 101.5], // Whoa-oh, livin’ on a prayer
      [11, 101.5, 105.6], // Take my hand, we’ll make it, I swear
      [12, 105.5, 110.1], // Whoa-oh, livin’ on a prayer
      [13, 113, 119], // Tommy’s got his six-string in hock, now he’s holding in
      [14, 119, 128.15], // What he used to make it talk, so tough, ooh, it’s tough
      [15, 128.17, 132.2], // Gina dreams of running away
      [16, 132.2, 135.7], // She cries in the night, Tommy whispers
      [17, 135.7, 143], // “Baby, it’s okay, someday”
      [18, 143.5, 148.3], // We’ve gotta hold on to what we’ve got
      [19, 148.3, 152], // It doesn’t make a difference if we make it or not
      [20, 152, 158], // We’ve got each other and that’s a lot for love
      [21, 158, 160.1], // We’ll give it a shot
      [22, 160.1, 164.2], // Whoa, we’re halfway there
      [23, 164.15, 168.1], // Whoa-oh, livin’ on a prayer
      [24, 168.1, 172], // Take my hand, we’ll make it, I swear
      [25, 172, 175.8], // Whoa-oh, livin’ on a prayer
      [26, 176.8, 180.3], // Livin’ on a prayer
      [27, 194.7, 200.65], // Oh, we’ve gotta hold on, ready or not
      [28, 200.65, 204.5], // You live for the fight when that’s all that you’ve got
      [29, 204.5, 208.4], // Whoa, we’re halfway there
      [30, 208.4, 212.3], // Whoa-oh, livin’ on a prayer
      [31, 212.3, 216], // Take my hand, we’ll make it, I swear
      [32, 216, 220], // Whoa-oh, livin’ on a prayer
      [33, 220, 223.80], // Whoa, we’re halfway there
      [34, 223.80, 227.70], // Whoa-oh, livin’ on a prayer
      [35, 227.70, 231.70], // Take my hand, we’ll make it, I swear
      [36, 231.70, 234.46], // Whoa-oh, livin’ on a prayer
      [37, 234.46, 238.57], // Whoa, we’re halfway there
      [38, 238.57, 242.46], // Whoa-oh, livin’ on a prayer
      [39, 242.46, 247], // Take my hand and we’ll make
    ],
  },
  "rush/tom-sawyer": {
    captionVideoId: "auLBLk4ibAk",
    lines: [
      [0, 7.50, 10.81], // A modern-day warrior, mean, mean stride
      [1, 10.81, 14], // Today’s Tom Sawyer, mean, mean pride
      [2, 25, 27.70], // Though his mind is not for rent
      [3, 28, 30.80], // Don’t put him down as arrogant
      [4, 31, 33.60], // His reserve, a quiet defense
      [5, 33.75, 36.10], // Riding out the day’s events
      [6, 37, 39], // The river
      [7, 54.50, 57.20], // What you say about his company
      [8, 57.20, 59.92], // Is what you say about society
      [9, 60, 62.92], // Catch the mist, catch the myth
      [10, 63, 66], // Catch the mystery, catch the drift
      [11, 73, 76.75], // The world is, the world is
      [12, 76.75, 80.10], // Love and life are deep
      [13, 80.50, 87.20], // Maybe as his skies are wide
      [14, 90, 92.92], // Today’s Tom Sawyer, he gets high on you
      [15, 92.95, 96.20], // And the space he invades, he gets by on you
      [16, 165.80, 168.20], // No, his mind is not for rent
      [17, 168.50, 170.92], // To any god or government
      [18, 171, 173.92], // Always hopeful, yet discontent
      [19, 173.80, 176.92], // He knows changes aren’t permanent
      [20, 177, 179.5], // But change is
      [21, 195, 197.92], // And what you say about his company
      [22, 198, 200.92], // Is what you say about society
      [23, 200.95, 203.40], // Catch the witness, catch the wit
      [24, 203.60, 206.80], // Catch the spirit, catch the spit
      [25, 214, 217.40], // The world is, the world is
      [26, 217.50, 220.5], // Love and life are deep
      [27, 221, 228], // Maybe as his eyes are wide
      [28, 230.80, 232.31], // Exit the warrior
      [29, 232.32, 235], // Today’s Tom Sawyer, he gets high on you
      [30, 235, 236.35], // And the energy you trade
      [31, 236.35, 237.65], // He gets right on to
      [32, 237.65, 241], // The friction of the day
    ],
  },
  "soundgarden/black-hole-sun": {
    captionVideoId: "3mbBbFH9fAg",
    lines: [
      [0, 16.55, 18.79], // In my eyes
      [1, 18.91, 21.26], // Indisposed
      [2, 21.38, 25.45], // In disguises no one knows
      [3, 25.57, 30.11], // Hides the face, lies the snake
      [4, 30.23, 34.7], // And the sun in my disgrace
      [5, 34.82, 39.67], // Boiling heat, summer stench
      [6, 39.79, 43.39], // Neath the black, the sky looks dead
      [7, 43.51, 48.15], // Call my name through the cream
      [8, 48.27, 54.93], // And I'll hear you scream again
      [9, 55.05, 57.4], // Black hole sun
      [10, 57.52, 60.7], // Won't you come
      [11, 60.82, 64.06], // And wash away the rain?
      [12, 64.18, 66.37], // Black hole sun
      [13, 66.49, 68.29], // Won't you come
      [14, 68.41, 71.31], // Won't you come
      [15, 71.43, 75.94], // Won't you come
      [16, 76.06, 80.57], // Stuttering, cold and damp
      [17, 80.69, 84.6], // Steal the warm wind, tired friend
      [18, 84.72, 88.76], // Times are gone for honest men
      [19, 88.88, 93.94], // And sometimes far too long for snakes
      [20, 94.06, 98.61], // In my shoes, a walking sleep
      [21, 98.73, 102.62], // And my youth, I pray to keep
      [22, 102.74, 107.13], // Heaven sent hell away
      [23, 107.25, 113.97], // No one sings like you anymore
      [24, 114.09, 116.36], // Black hole sun
      [25, 116.48, 119.31], // Won't you come
      [26, 119.43, 123.24], // And wash away the rain?
      [27, 123.36, 125.28], // Black hole sun
      [28, 125.4, 127.45], // Won't you come
      [29, 127.57, 132.36], // Won't you come
      [30, 132.48, 134.5], // Black hole sun
      [31, 134.62, 137.76], // Won't you come
      [32, 137.88, 141.28], // And wash away the rain?
      [33, 141.4, 143.33], // Black hole sun
      [34, 143.45, 145.32], // Won't you come
      [35, 145.44, 152.93], // Won't you come (Black hole sun, black hole sun)
      [36, 153.05, 159.15], // Won't you come (Black hole sun, black hole sun)
      [37, 159.27, 165.95], // Won't you come (Black hole sun, black hole sun)
      [38, 166.07, 170.9], // Won't you come? (Black hole sun, black hole sun)
      [39, 207.54, 209.85], // Hang my head
      [40, 209.97, 212.15], // Drown my fear
      [41, 212.27, 218.66], // Till you all just disappear
      [42, 218.78, 220.61], // Black hole sun
      [43, 220.73, 224.01], // Won't you come
      [44, 224.13, 227.66], // And wash away the rain?
      [45, 227.78, 229.84], // Black hole sun
      [46, 229.96, 232.0], // Won't you come
      [47, 232.12, 236.85], // Won't you come
      [48, 236.97, 238.8], // Black hole sun
      [49, 238.92, 242.04], // Won't you come
      [50, 242.16, 245.58], // And wash away the rain?
      [51, 245.7, 247.95], // Black hole sun
      [52, 248.07, 250.11], // Won't you come
      [53, 250.23, 256.54], // Won't you come (Black hole sun, black hole sun)
      [54, 256.66, 263.24], // Won't you come (Black hole sun, black hole sun)
      [55, 263.36, 270.19], // Won't you come (Black hole sun, black hole sun)
      [56, 270.31, 276.27], // Won't you come (Black hole sun, black hole sun)
      [57, 276.39, 283.31], // Won't you come (Black hole sun, black hole sun)
      [58, 283.43, 289.8], // Won't you come (Black hole sun, black hole sun)
      [59, 289.92, 296.55], // Won't you come
      [60, 296.67, 299.55], // Won't you come
    ],
  },
  "soundgarden/fell-on-black-days": {
    captionVideoId: "ySzrJ4GRF7s",
    lines: [
      [0, 32.0, 38.92], // Whatsoever I’ve feared has come to life
      [1, 39.0, 45.92], // Whatsoever I’ve fought off became my life
      [2, 46.0, 52.92], // Just when everyday seemed to greet me with a smile
      [3, 53.0, 59.92], // Sunspots have faded, now I’m doing time
      [4, 60.0, 69.92], // Now I’m doing time
      [5, 70.0, 76.92], // ’Cause I fell on black days
      [6, 77.0, 85.92], // I fell on black days
      [7, 86.0, 92.92], // Whomsoever I’ve cured, I’ve sickened now
      [8, 93.0, 100.92], // And whomsoever I’ve cradled, I’ve put you down
      [9, 101.0, 104.92], // I’m a search light soul they say
      [10, 105.0, 107.92], // But I can’t see it in the night
      [11, 108.0, 113.92], // I’m only faking when I get it right
      [12, 114.0, 123.92], // When I get it right
      [13, 124.0, 131.92], // ’Cause I fell on black days
      [14, 132.0, 138.92], // I fell on black days
      [15, 139.0, 140.92], // How would I know
      [16, 141.0, 145.92], // That this could be my fate?
      [17, 146.0, 147.92], // How would I know
      [18, 148.0, 160.15], // That this could be my fate? Yeah
      [19, 181.0, 184.92], // What you wanted to see good
      [20, 185.0, 187.92], // Has made you blind
      [21, 188.0, 191.92], // And what you wanted to be yours
      [22, 192.0, 195.92], // Has made it mine
      [23, 196.0, 199.92], // So don’t you lock up something
      [24, 200.0, 202.92], // That you wanted to see fly
      [25, 203.0, 205.92], // Hands are for shaking
      [26, 206.0, 213.92], // Not tying, no, not tying
      [27, 214.0, 219.92], // I sure don’t mind a change
      [28, 220.0, 225.92], // I sure don’t mind a change
      [29, 226.0, 232.92], // Yeah, I sure don’t mind, sure don’t mind a change
      [30, 233.0, 240.92], // I sure don’t mind a change
      [31, 241.0, 248.92], // ’Cause I fell on black days
      [32, 249.0, 255.92], // I fell on black days
      [33, 256.0, 257.92], // How would I know
      [34, 258.0, 262.92], // That this could be my fate?
      [35, 263.0, 264.92], // How would I know
      [36, 265.0, 269.92], // That this could be my fate?
      [37, 270.0, 271.92], // How would I know
      [38, 272.0, 276.92], // That this could be my fate?
      [39, 277.0, 279.92], // How would I know
      [40, 280.0, 290.92], // That this could be my fate?
      [41, 291.0, 295.15], // I sure don’t mind a change
    ],
  },
  "soundgarden/jesus-christ-pose": {
    captionVideoId: "14r7y6rM6zA",
    lines: [
      [0, 116.0, 119.92], // And you stare at me
      [1, 120.0, 123.92], // In your Jesus Christ pose
      [2, 124.0, 126.92], // Arms held out
      [3, 127.0, 130.92], // Like you’ve been carrying a load
      [4, 131.0, 133.92], // And you swear to me
      [5, 134.0, 136.92], // You don’t want to be my slave
      [6, 137.0, 143.92], // But you’re staring at me like I
      [7, 144.0, 148.92], // Like I need to be saved
      [8, 149.0, 150.92], // Saved
      [9, 151.0, 155.92], // Like I need to be saved
      [10, 156.0, 159.92], // Saved
      [11, 160.0, 165.92], // In your Jesus Christ pose
      [12, 166.0, 178.15], // In your Jesus Christ pose
      [13, 188.0, 190.92], // Arms held out
      [14, 191.0, 194.92], // In your Jesus Christ pose
      [15, 195.0, 197.92], // Thorns and shroud
      [16, 198.0, 201.92], // Like it’s the coming of the Lord
      [17, 202.0, 204.92], // And I swear to you
      [18, 205.0, 208.92], // That I would never feed you pain
      [19, 209.0, 214.92], // But you’re staring at me like I
      [20, 215.0, 219.92], // Like I’m driving the nails
      [21, 220.0, 221.92], // Nails
      [22, 222.0, 227.92], // Like I’m driving the nails
      [23, 228.0, 229.92], // Nails
      [24, 230.0, 232.92], // Like I’m driving the nails
      [25, 233.0, 236.92], // Nails, nails
      [26, 237.0, 239.92], // Like I’m driving the nails
      [27, 240.0, 244.92], // Nails
      [28, 245.0, 251.92], // In your Jesus Christ pose
      [29, 252.0, 264.15], // In your Jesus Christ pose
      [30, 274.0, 276.92], // Arms held out
      [31, 277.0, 280.92], // In your Jesus Christ pose
      [32, 281.0, 283.92], // Thorns and shroud
      [33, 284.0, 287.92], // Like it’s the coming of the Lord
      [34, 288.0, 290.92], // Would it pain you more to walk on water
      [35, 291.0, 294.92], // Than to wear a crown of thorns?
      [36, 295.0, 300.92], // It wouldn’t pain me more to bury you rich
      [37, 301.0, 304.92], // Than to bury you
      [38, 305.0, 309.92], // Poor (in your Jesus Christ pose)
      [39, 310.0, 317.15], // Poor (in your Jesus Christ pose)
    ],
  },
  "soundgarden/pretty-noose": {
    captionVideoId: "f8nkHrv_4Mg",
    lines: [
      [0, 30.0, 31.92], // I caught the moon today
      [1, 32.0, 33.92], // Pick it up
      [2, 34.0, 41.92], // And throw it away all right
      [3, 42.0, 44.92], // I got the perfect steal
      [4, 45.0, 45.92], // A cleaner love
      [5, 46.0, 54.92], // With a dirty feel all right
      [6, 55.0, 57.92], // Fallout and take the bait
      [7, 58.0, 58.92], // Eat the fruit
      [8, 59.0, 66.92], // And kiss the snake goodnight
      [9, 67.0, 69.92], // Common ruse, dirty face
      [10, 70.0, 72.92], // Pretty noose is pretty hate
      [11, 73.0, 79.92], // And I don’t like what you got me hanging from
      [12, 80.0, 85.92], // And I don’t like what you got me hanging from
      [13, 86.0, 98.15], // And I don’t like what you got me hanging from
      [14, 104.0, 106.92], // Let your motor race
      [15, 107.0, 107.92], // Pick it up
      [16, 108.0, 116.92], // And get this mother gone
      [17, 117.0, 119.92], // Out from and far away
      [18, 120.0, 120.92], // The wooden stake
      [19, 121.0, 128.92], // This thing has got me on
      [20, 129.0, 131.92], // Diamond rope, silver chain
      [21, 132.0, 134.92], // Pretty noose is pretty pain
      [22, 135.0, 140.92], // And I don’t like what you got me hanging from
      [23, 141.0, 146.92], // And I don’t like what you got me hanging from
      [24, 147.0, 153.92], // And I don’t like what you got me hanging from
      [25, 154.0, 166.15], // And I don’t like what you got me hanging from
      [26, 186.0, 188.92], // Common ruse, dirty face
      [27, 189.0, 191.92], // Pretty noose is pretty hate
      [28, 192.0, 195.92], // And I don’t care what you got
      [29, 196.0, 198.92], // I don’t care what you need
      [30, 199.0, 202.92], // I don’t want anything
      [31, 203.0, 209.92], // And I don’t like what you got me hanging from
      [32, 210.0, 215.92], // And I don’t like what you got me hanging from
      [33, 216.0, 221.92], // And I don’t like what you got me hanging from
      [34, 222.0, 227.92], // And I don’t like what you got me hanging from
      [35, 228.0, 234.92], // And I don’t like what you got me hanging from
      [36, 235.0, 242.92], // And I don’t like what you got me hanging from
      [37, 243.0, 247.15], // Yeah
    ],
  },
  "soundgarden/rusty-cage": {
    captionVideoId: "pBZs_Py-1_0",
    lines: [
      [0, 28.0, 32.9], // Oh, you wired me awake
      [1, 32.9, 37.8], // And hit me with a hand of broken nails
      [2, 37.8, 42.85], // Yeah, you tied my lead and pulled my chain
      [3, 42.85, 46.5], // To watch my blood begin to boil
      [4, 46.5, 52.6], // But I’m gonna break, I’m gonna break my
      [5, 52.55, 56.5], // I’m gonna break my rusty cage and run
      [6, 56.0, 62], // Yeah, I’m gonna break, I’m gonna break my
      [7, 62, 75.92], // I’m gonna break my rusty cage and run
      [8, 76.0, 80.5], // Too cold to start a fire
      [9, 80.5, 86.5], // I’m burning diesel, burning dinosaur bones
      [10, 86.5, 91.5], // Yeah, I’ll take the river down to still water
      [11, 91.8, 95.3], // And ride a pack of dogs
      [12, 95.3, 100.7], // But I’m gonna break, I’m gonna break my
      [13, 100.7, 105], // I’m gonna break my rusty cage and run
      [14, 105, 110], // Yeah, I’m gonna break, I’m gonna break my
      [15, 110, 119], // I’m gonna break my rusty cage and run
      [16, 127.5, 135], // Hit like a Phillips head into my brain
      [17, 137.35, 143.8], // It’s gonna be too dark to sleep again
      [18, 146.7, 153.5], // Cutting my teeth on bars and rusty chains
      [19, 154, 164], // I’m gonna break my rusty cage and run
      [20, 173.3, 178.5], // When the forest burns along the road
      [21, 181.5, 187], // Like God’s eyes in my headlights
      [22, 190, 196], // And when the dogs are looking for their bones
      [23, 199, 204.6], // And it’s raining ice picks on your steel shore
      [24, 207, 214], // I’m gonna break, I’m gonna break my
      [25, 216, 227], // I’m gonna break my rusty cage and run
    ],
  },
  "soundgarden/spoonman": {
    captionVideoId: "T0_zzCLLRvE",
    lines: [
      [0, 33.0, 35.92], // Feel the rhythm with your hands
      [1, 36.0, 37.92], // (Steal the rhythm while you can)
      [2, 38.0, 42.92], // Spoonman
      [3, 43.0, 45.92], // Speak the rhythm on your own
      [4, 46.0, 47.92], // (Speak the rhythm all alone)
      [5, 48.0, 56.92], // Spoonman
      [6, 57.0, 62.92], // Spoonman, come together with your hands
      [7, 63.0, 67.92], // Save me, I’m together with your plan
      [8, 68.0, 70.92], // Save me, yeah
      [9, 71.0, 76.92], // Save, oh
      [10, 77.0, 79.92], // Oh, all my friends are Indians
      [11, 80.0, 81.92], // (All my friends are brown and red)
      [12, 82.0, 86.92], // Spoonman
      [13, 87.0, 89.92], // And all my friends are skeletons
      [14, 90.0, 92.92], // (They beat the rhythm with their bones)
      [15, 93.0, 96.92], // Spoonman
      [16, 97.0, 101.92], // Oh
      [17, 102.0, 106.92], // Spoonman, come together with your hands
      [18, 107.0, 111.92], // Save me, I’m together with your plan
      [19, 112.0, 116.92], // Save me
      [20, 117.0, 120.92], // Save
      [21, 121.0, 123.92], // Save me
      [22, 124.0, 126.92], // Save me, yeah
      [23, 127.0, 129.92], // Save
      [24, 130.0, 131.15], // With your
      [25, 148.0, 154.92], // With your hands
      [26, 155.0, 158.92], // With your hands
      [27, 159.0, 176.15], // Come on, come on, come on, come on
      [28, 221.0, 222.92], // Come on while I get off
      [29, 223.0, 227.92], // Spoonman, come together with your hands
      [30, 228.0, 233.92], // Save me, I’m together with your plan
      [31, 234.0, 237.92], // Save me
      [32, 238.0, 242.92], // Save, yeah
      [33, 243.0, 245.92], // Save me
      [34, 246.0, 251.92], // With your, with your hands
      [35, 252.0, 254.92], // Feel the rhythm with your hands
      [36, 255.0, 256.92], // (Steal the rhythm while you can)
      [37, 257.0, 261.15], // Spoonman
    ],
  },
};
