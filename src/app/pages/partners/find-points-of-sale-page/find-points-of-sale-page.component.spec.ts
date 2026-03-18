import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FindPointsOfSalePageComponent } from './find-points-of-sale-page.component';

describe('FindPointsOfSalePageComponent', () => {
  let component: FindPointsOfSalePageComponent;
  let fixture: ComponentFixture<FindPointsOfSalePageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FindPointsOfSalePageComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FindPointsOfSalePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
