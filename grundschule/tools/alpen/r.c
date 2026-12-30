// Höhenfeld mit Strahlen abtasten. in.f32: N*N, Zelle m. Ausgabe je Bildpunkt: x,y,z,dist (float32), dist<0 = Himmel
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <pthread.h>
static float*H;static int N;static double M;static int W,Hh;static double cx,cy,cz,az,fov,vmin,vfov,ex;static float*O;static double R0;
static inline double h(double x,double y){double u=x/M,v=y/M;if(u<0||v<0||u>=N-1||v>=N-1)return -1e4;int i=u,j=v;double a=u-i,b=v-j;float*p=H+(size_t)j*N+i;return ((p[0]*(1-a)+p[1]*a)*(1-b)+(p[N]*(1-a)+p[N+1]*a)*b)*ex;}
static void*zeile(void*q){int t=(int)(long)q;for(int i=t;i<W;i+=4){double a=az+fov*((i+.5)/W-.5),dx=sin(a),dy=-cos(a);// Spalte von unten nach oben: Entfernung waechst nur
 double r=R0;for(int j=Hh-1;j>=0;j--){double tn=vmin+vfov*(Hh-1-j+.5)/Hh;float*o=O+4*((size_t)j*W+i);int hit=0;double pr=r;
  while(r<16000){double z=cz+tn*r-r*r/12742000.0*0;double g=h(cx+dx*r,cy+dy*r);if(g>=z){double lo=pr,hi=r;for(int k=0;k<12;k++){double m=(lo+hi)/2;if(h(cx+dx*m,cy+dy*m)>=cz+tn*m)hi=m;else lo=m;}r=lo;hit=1;o[0]=cx+dx*hi;o[1]=cy+dy*hi;o[2]=cz+tn*hi;o[3]=hi;break;}if(g<-9000)break;pr=r;double s=(z-g)*.25;double mi=M*.35;r+=s>mi?s:mi;}
  if(!hit){for(;j>=0;j--)O[4*((size_t)j*W+i)+3]=-1;break;}}}return 0;}
int main(int c,char**v){FILE*f=fopen(v[1],"rb");N=atoi(v[2]);M=atof(v[3]);cx=atof(v[4]);cy=atof(v[5]);cz=atof(v[6]);az=atof(v[7]);fov=atof(v[8]);vmin=atof(v[9]);vfov=atof(v[10]);W=atoi(v[11]);Hh=atoi(v[12]);ex=atof(v[13]);R0=atof(v[14]);
 H=malloc((size_t)N*N*4);fread(H,4,(size_t)N*N,f);fclose(f);O=calloc((size_t)W*Hh*4,4);pthread_t p[4];for(long i=0;i<4;i++)pthread_create(p+i,0,zeile,(void*)i);for(int i=0;i<4;i++)pthread_join(p[i],0);f=fopen(v[15],"wb");fwrite(O,16,(size_t)W*Hh,f);fclose(f);}
