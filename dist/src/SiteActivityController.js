export class SiteActivityController {
  constructor() {
    this.activityFactor = 1;
    this.state = 'active';
    this.label = 'Active construction';
  }

  update(snapshot, deltaSeconds = 0.016) {
    const sunAlt = snapshot.astronomy?.sunAltitude ?? 0.3;
    const isNight = sunAlt < -0.02;
    const rainFactor = snapshot.smoothed.rainFactor ?? 0;
    const stormFactor = snapshot.smoothed.stormFactor ?? 0;

    let targetFactor = 1.0;
    if (stormFactor > 0.4 || rainFactor > 0.45) {
      targetFactor = 0.1;
      this.state = 'sheltered';
      this.label = 'Outdoor work paused (weather)';
    } else if (isNight) {
      targetFactor = 0.25;
      this.state = 'night_watch';
      this.label = 'Night lighting & reduced activity';
    } else if (rainFactor > 0.1) {
      targetFactor = 0.55;
      this.state = 'cautious';
      this.label = 'Light rain adjustments';
    } else {
      targetFactor = 1.0;
      this.state = 'active';
      this.label = 'Normal daytime construction';
    }

    const alpha = Math.min(1, deltaSeconds * 1.5);
    this.activityFactor += (targetFactor - this.activityFactor) * alpha;
    return {
      factor: this.activityFactor,
      state: this.state,
      label: this.label
    };
  }
}
