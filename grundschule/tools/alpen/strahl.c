// Panorama eines Höhenfelds. Ausgabe je Bildpunkt 12 float: x y z d | nx ny nz ao | 0..; danach Licht je Richtung in eigene Datei
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <pthread.h>
static float*H;static int NX,NY,W,Hh,NL,AN;static double M,cx,cy,cz,az,fov,vmin,vfov,ex,R0;static float*O,*Li;static double LD[16][3];
static inline double h(double x,double y){double u=x/M,v=y/M;if(u<0||v<0||u>=NX-1||v>=NY-1)return -1e4;int i=u,j=v;double a=u-i,b=v-j;float*p=H+(size_t)j*NX+i;return ((p[0]*(1-a)+p[1]*a)*(1-b)+(p[NX]*(1-a)+p[NX+1]*a)*b)*ex;}
// 0 Schatten .. 1 Sonne, weicher Rand
static double frei(double x,double y,double z,double*d,double max,double weich){double k=1,L=sqrt(d[0]*d[0]+d[1]*d[1]),dx=d[0]/L,dy=d[1]/L,t=d[2]/L;for(double r=M*1.5;r<max;){double q=z+t*r-h(x+dx*r,y+dy*r);if(q<-1e3)break;double s=.5+q/(r*weich+M*1.2);if(s<k)k=s;if(k<=0)return 0;if(z+t*r>2700)break;double w=q*.5/(1+t);r+=w>M*.8?w:M*.8;}return k*k*(3-2*k);}
static void*A(void*q){long t=(long)q;for(int i=t;i<W;i+=AN){double a=az+fov*((i+.5)/W-.5),dx=sin(a),dy=-cos(a),r=R0;for(int j=Hh-1;j>=0;j--){double tn=vmin+vfov*(Hh-1-j+.5)/Hh;float*o=O+8*((size_t)j*W+i);int hit=0;double pr=r;
  while(r<11000){double z=cz+tn*r,g=h(cx+dx*r,cy+dy*r);if(g<-9000)break;if(g>=z){double lo=pr,hi=r;for(int k=0;k<12;k++){double m=(lo+hi)/2;if(h(cx+dx*m,cy+dy*m)>=cz+tn*m)hi=m;else lo=m;}r=lo;hit=1;o[0]=cx+dx*hi;o[1]=cy+dy*hi;o[2]=cz+tn*hi;o[3]=hi;break;}pr=r;double s=(z-g)*.25,mi=M*.4;r+=s>mi?s:mi;}
  if(!hit){for(;j>=0;j--)O[8*((size_t)j*W+i)+3]=-1;break;}
  double x=o[0],y=o[1],z=h(x,y),e=M*1.0>o[3]*fov/W?M*1.0:o[3]*fov/W,gx=(h(x+e,y)-h(x-e,y))/(2*e),gy=(h(x,y+e)-h(x,y-e))/(2*e),l=1/sqrt(1+gx*gx+gy*gy);o[4]=-gx*l;o[5]=-gy*l;o[6]=l;
  double ao=0;for(int k=0;k<12;k++){double b=(k+.37*(i&1)+.21*(j&1))*M_PI/6,c=cos(b),s=sin(b),mx=0;for(double R=M*1.5;R<420;R*=1.55){double q=(h(x+c*R,y+s*R)-z)/R;if(q>mx)mx=q;}ao+=1-mx/sqrt(1+mx*mx);}o[7]=ao/12;
  for(int k=0;k<NL;k++){double*D=LD[k],n=o[4]*D[0]+o[5]*D[1]+o[6]*D[2];Li[((size_t)k*Hh+j)*W+i]=n<=0?0:n*frei(x,y,z,D,7000,.022);}
 }}return 0;}
int main(int c,char**v){int k=1;FILE*f=fopen(v[k++],"rb");NX=atoi(v[k++]);NY=atoi(v[k++]);M=atof(v[k++]);cx=atof(v[k++]);cy=atof(v[k++]);cz=atof(v[k++]);az=atof(v[k++]);fov=atof(v[k++]);vmin=atof(v[k++]);vfov=atof(v[k++]);W=atoi(v[k++]);Hh=atoi(v[k++]);ex=atof(v[k++]);R0=atof(v[k++]);NL=atoi(v[k++]);for(int i=0;i<NL;i++)for(int j=0;j<3;j++)LD[i][j]=atof(v[k++]);
 size_t n=(size_t)NX*NY;H=malloc(n*4);if(fread(H,4,n,f)!=n)return 1;fclose(f);O=calloc((size_t)W*Hh*8,4);Li=calloc((size_t)W*Hh*NL+1,4);AN=4;pthread_t p[4];for(long i=0;i<4;i++)pthread_create(p+i,0,A,(void*)i);for(int i=0;i<4;i++)pthread_join(p[i],0);
 f=fopen("g.bin","wb");fwrite(O,32,(size_t)W*Hh,f);fclose(f);f=fopen("l.bin","wb");fwrite(Li,4,(size_t)W*Hh*NL,f);fclose(f);}
